# Dodatne glasbene podlage za Studio TikTok videe (lastno delo, sintetizirano, brez avtorskih pravic tretjih).
#
#   python3 scripts/glasba-studio.py    # → glasba/studio-*.m4a
#
# Šest podlag z različnim tempom in razpoloženjem (jutro, lo-fi, energija, mirno, praznično, večer),
# da zaporedje videov ni enolično. Vsaka traja 64 s, se ponavlja brez šiva in ima mehak začetek.
import os
import subprocess
import tempfile
import wave

import numpy as np

SR = 44100
KOREN = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
MAPA = os.path.join(KOREN, "glasba")
rng = np.random.default_rng(11)


def hz(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def env(n, a, r):
    e = np.ones(n)
    a, r = min(a, n), min(r, n)
    e[:a] = np.linspace(0, 1, a)
    e[n - r :] *= np.linspace(1, 0, r)
    return e


def pad(note, d, g=0.10):
    t = np.arange(int(d * SR)) / SR
    s = sum(np.sin(2 * np.pi * hz(n) * t * (1 + x)) for n in note for x in (-0.002, 0.002)) / (2 * len(note))
    return g * s * env(len(t), int(0.5 * SR), int(0.7 * SR))


def kalimba(n, d, g=0.2):
    t = np.arange(int(d * SR)) / SR
    s = np.sin(2 * np.pi * hz(n) * t) + 0.25 * np.sin(2 * np.pi * hz(n) * 4.0 * t) * np.exp(-t * 14)
    return g * s * np.exp(-t * 4.5) * env(len(t), 60, 300)


def zvonec(n, d, g=0.12):
    t = np.arange(int(d * SR)) / SR
    s = np.sin(2 * np.pi * hz(n) * t) + 0.5 * np.sin(2 * np.pi * hz(n) * 2.76 * t) + 0.3 * np.sin(2 * np.pi * hz(n) * 5.4 * t)
    return g * s * np.exp(-t * 3) * env(len(t), 40, 400)


def bas(n, d, g=0.2):
    t = np.arange(int(d * SR)) / SR
    return g * np.tanh(1.4 * np.sin(2 * np.pi * hz(n - 24) * t)) * env(len(t), 200, int(0.06 * SR))


def boben(g=0.45):
    t = np.arange(int(0.25 * SR)) / SR
    f = 105 * np.exp(-t * 17) + 42
    return g * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)


def snap(g=0.10):
    t = np.arange(int(0.12 * SR)) / SR
    return g * rng.standard_normal(len(t)) * np.exp(-t * 34)


def hat(g=0.035):
    t = np.arange(int(0.05 * SR)) / SR
    return g * np.diff(rng.standard_normal(len(t)), prepend=0) * np.exp(-t * 85)


def put(sled, z, c):
    i = int(c * SR)
    k = min(len(sled), i + len(z))
    if i < len(sled):
        sled[i:k] += z[: k - i]


def skladba(bpm, akordi, solo, boben_vzorec, zvon=False, swing=0.0, dolzina=64):
    takt = 4 * 60 / bpm
    sled = np.zeros(int(dolzina * SR) + SR)
    for k in range(int(dolzina / takt)):
        a = akordi[k % len(akordi)]
        z = k * takt
        put(sled, pad([n + 12 for n in a], takt + 0.4), z)
        put(sled, bas(a[0], takt * 0.9), z)
        korak = takt / 8
        for j in range(8):
            if solo[j % len(solo)]:
                put(sled, kalimba(a[(j * 2 + k) % len(a)] + 24, korak * 3), z + j * korak + (swing * korak if j % 2 else 0))
        if zvon and k % 2 == 0:
            put(sled, zvonec(a[2] + 36, takt), z)
        for j in range(8):
            u = z + j * korak + (swing * korak if j % 2 else 0)
            if boben_vzorec[j % len(boben_vzorec)] == "b":
                put(sled, boben(), u)
            elif boben_vzorec[j % len(boben_vzorec)] == "s":
                put(sled, snap(), u)
            put(sled, hat(), u + korak / 2)
    sled = sled[: int(dolzina * SR)]
    sled = np.convolve(sled, np.ones(4) / 4, mode="same")
    sled *= env(len(sled), int(1.5 * SR), int(0.02 * SR))
    return np.tanh(sled * 1.2) * 0.8


# Akordi kot MIDI (koren, terca, kvinta, septima).
SKLADBE = {
    "studio-jutro": dict(bpm=104, akordi=[[53, 57, 60, 64], [50, 53, 57, 60], [46, 50, 53, 57], [48, 52, 55, 58]], solo=[1, 0, 1, 1, 0, 1, 0, 1], boben_vzorec="b-s-b-s-"),
    "studio-lofi": dict(bpm=84, akordi=[[50, 53, 57, 60], [43, 46, 50, 53], [46, 50, 53, 57], [45, 49, 52, 55]], solo=[1, 0, 0, 1, 0, 1, 0, 0], boben_vzorec="b--sb--s", swing=0.28),
    "studio-energija": dict(bpm=122, akordi=[[45, 48, 52], [41, 45, 48], [43, 47, 50], [48, 52, 55]], solo=[1, 1, 0, 1, 1, 0, 1, 1], boben_vzorec="b-sbb-s-"),
    "studio-mirno": dict(bpm=68, akordi=[[48, 52, 55, 59], [53, 57, 60, 64], [45, 48, 52, 55], [50, 53, 57, 60]], solo=[1, 0, 0, 0, 1, 0, 0, 0], boben_vzorec="b-------"),
    "studio-prazniki": dict(bpm=96, akordi=[[48, 52, 55, 59], [45, 48, 52, 55], [53, 57, 60, 64], [43, 47, 50, 53]], solo=[1, 0, 1, 0, 1, 0, 1, 1], boben_vzorec="b---s---", zvon=True),
    "studio-vecer": dict(bpm=76, akordi=[[45, 48, 52, 55], [50, 53, 57, 60], [41, 45, 48, 52], [43, 47, 50, 54]], solo=[1, 0, 1, 0, 0, 1, 0, 0], boben_vzorec="b---b-s-", swing=0.18),
}

os.makedirs(MAPA, exist_ok=True)
for ime, nast in SKLADBE.items():
    s = skladba(**nast)
    st = np.stack([s, np.roll(s, int(0.012 * SR))], axis=1)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        pot = f.name
    with wave.open(pot, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype("<i2").tobytes())
    cilj = os.path.join(MAPA, ime + ".m4a")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", pot, "-c:a", "aac", "-b:a", "160k", cilj], check=True)
    os.remove(pot)
    print("✓", cilj)
