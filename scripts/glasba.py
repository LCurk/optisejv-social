# Sintetizira glasbene podlage za videe (lastno delo, brez licenčnih omejitev).
#
#   python3 scripts/glasba.py    # → glasba/{mirna,svetla,odlocna}.m4a
#
# Vsaka podlaga traja 64 s, se ponavlja brez šiva in ima mehak začetek. Video jo odreže na
# svojo dolžino in na koncu postopno utiša (predstavitve.mjs).
import os
import subprocess
import tempfile
import wave

import numpy as np

SR = 44100
KOREN = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
MAPA = os.path.join(KOREN, "glasba")
rng = np.random.default_rng(7)


def hz(nota):
    return 440.0 * 2 ** ((nota - 69) / 12)


def ovojnica(n, a, r):
    e = np.ones(n)
    a, r = min(a, n), min(r, n)
    e[:a] = np.linspace(0, 1, a)
    e[n - r :] *= np.linspace(1, 0, r)
    return e


def pad(note, dolzina, glasnost=0.12):
    t = np.arange(int(dolzina * SR)) / SR
    s = sum(np.sin(2 * np.pi * hz(n) * t * (1 + d)) for n in note for d in (-0.002, 0.002))
    s = s / (2 * len(note))
    return glasnost * s * ovojnica(len(t), int(0.4 * SR), int(0.6 * SR))


def pluck(nota, dolzina, glasnost=0.18):
    t = np.arange(int(dolzina * SR)) / SR
    s = np.sin(2 * np.pi * hz(nota) * t) + 0.3 * np.sin(4 * np.pi * hz(nota) * t)
    return glasnost * s * np.exp(-t * 6) * ovojnica(len(t), 80, 400)


def bas(nota, dolzina, glasnost=0.22):
    t = np.arange(int(dolzina * SR)) / SR
    s = np.tanh(1.5 * np.sin(2 * np.pi * hz(nota - 24) * t))
    return glasnost * s * ovojnica(len(t), 200, int(0.05 * SR))


def boben(glasnost=0.5):
    t = np.arange(int(0.25 * SR)) / SR
    f = 110 * np.exp(-t * 18) + 45
    return glasnost * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)


def ploskanje(glasnost=0.12):
    t = np.arange(int(0.15 * SR)) / SR
    return glasnost * rng.standard_normal(len(t)) * np.exp(-t * 30)


def cinela(glasnost=0.04):
    t = np.arange(int(0.05 * SR)) / SR
    s = rng.standard_normal(len(t))
    s = np.diff(s, prepend=0)  # visoke frekvence
    return glasnost * s * np.exp(-t * 80)


def dodaj(sled, zvok, cas):
    i = int(cas * SR)
    k = min(len(sled), i + len(zvok))
    if i < len(sled):
        sled[i:k] += zvok[: k - i]


def skladba(bpm, akordi, ritem, arpeggio, dolzina=64):
    takt = 4 * 60 / bpm
    sled = np.zeros(int(dolzina * SR) + SR)
    stevilo = int(dolzina / takt)
    for k in range(stevilo):
        a = akordi[k % len(akordi)]
        z = k * takt
        dodaj(sled, pad([n + 12 for n in a], takt + 0.3), z)
        dodaj(sled, bas(a[0], takt * 0.95), z)
        if arpeggio:
            korak = takt / 8
            for j in range(8):
                dodaj(sled, pluck(a[j % len(a)] + 24, korak * 1.8), z + j * korak)
        for j in range(4):
            u = z + j * takt / 4
            if "boben" in ritem and (j % 2 == 0 or ritem == "boben4"):
                dodaj(sled, boben(), u)
            if "ploskanje" in ritem and j % 2 == 1:
                dodaj(sled, ploskanje(), u)
            dodaj(sled, cinela(), u + takt / 8)
    sled = sled[: int(dolzina * SR)]
    # mehko: nizkoprepustni filter (povprečje) in omejevalnik
    jedro = np.ones(4) / 4
    sled = np.convolve(sled, jedro, mode="same")
    sled *= ovojnica(len(sled), int(1.5 * SR), int(0.02 * SR))
    sled = np.tanh(sled * 1.2) * 0.8
    return sled


SKLADBE = {
    # Cmaj7 – Am7 – Dm7 – G7, počasno, za predstavitve in podcast
    "mirna": dict(bpm=82, akordi=[[48, 52, 55, 59], [45, 48, 52, 55], [50, 53, 57, 60], [43, 47, 50, 53]], ritem="boben", arpeggio=True),
    # C – G – Am – F, vesela, za kratke videe
    "svetla": dict(bpm=112, akordi=[[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]], ritem="boben4 ploskanje", arpeggio=True),
    # Am – F – C – G, odločna, za gradbince in poslovne teme
    "odlocna": dict(bpm=100, akordi=[[45, 48, 52], [41, 45, 48], [48, 52, 55], [43, 47, 50]], ritem="boben ploskanje", arpeggio=False),
}

os.makedirs(MAPA, exist_ok=True)
for ime, nast in SKLADBE.items():
    s = skladba(**nast)
    stereo = np.stack([s, np.roll(s, int(0.012 * SR))], axis=1)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        pot = f.name
    with wave.open(pot, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((stereo * 32767).astype("<i2").tobytes())
    cilj = os.path.join(MAPA, ime + ".m4a")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", pot, "-c:a", "aac", "-b:a", "160k", cilj], check=True)
    os.remove(pot)
    print("✓", cilj)
