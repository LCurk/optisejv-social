# Podcast z umetnim glasom: scenarij (podcast/0N-*.md) prebere slovenski glas Artur (Piper).
#   python3 scripts/podcast_glas.py 1 [2 3]
# Potrebuje: pip install piper-tts in glas sl_SI-artur-medium (.onnx in .onnx.json) v mapi iz PIPER_GLAS
# (privzeto ~/.cache/piper), prenos: https://huggingface.co/rhasspy/piper-voices/tree/main/sl/sl_SI/artur/medium
# Izhod: podcast/posnetki/<st>.m4a (govor, kratka glasba na začetku in koncu, glasnost -16 LUFS)
# in podcast/posnetki/<st>.json (začetek vsakega poglavja in odstavka), časi odsekov v epizode.json.
# Video nato naredi: node scripts/podcast.mjs <st>
import json, os, re, subprocess, sys, tempfile, wave
from pathlib import Path

KOREN = Path(__file__).resolve().parents[1]
POD = KOREN / "podcast"
GLAS = Path(os.environ.get("PIPER_GLAS", Path.home() / ".cache/piper")) / "sl_SI-artur-medium.onnx"
PREMOR_ODSTAVEK, PREMOR_POGLAVJE = 0.55, 1.1

# Izgovorjava: kar glas prebere narobe, zapišemo, kot se reče.
IZGOVOR = [
    (r"portal\.optisejv\.si", "portal pika opti sejv pika es i"),
    (r"OptiSejv", "Opti sejv"),
    (r"[Ff]reelanc", lambda m: ("F" if m.group(0)[0] == "F" else "f") + "rilens"),
    (r"\bSMS\b", "esemes"),
    (r"\bbarre\b", "bar"),
    (r"račun 2026-014", "račun številka štirinajst"),
    (r"\bs\.p\.", "es pe"),
]


def govor(md):
    """Poglavja (naslov, odstavki) med »## Hook« in razdelkom z odseki."""
    besedilo = md.split("## Hook", 1)[1]
    besedilo = "## Hook" + re.split(r"\n---\n", besedilo)[0]
    poglavja = []
    for kos in re.split(r"\n## ", besedilo):
        glava, *telo = kos.strip().split("\n", 1)
        naslov = re.sub(r"\s*\(\d+:\d+\)\s*$", "", glava.lstrip("# ")).strip()
        odstavki = []
        for o in re.split(r"\n\s*\n", telo[0] if telo else ""):
            o = re.sub(r"\*\*(.+?)\*\*", r"\1", o.strip())
            o = o.replace("»", "").replace("«", "").replace("…", "...")
            for vzorec, zamenjava in IZGOVOR:
                o = re.sub(vzorec, zamenjava, o)
            if o:
                odstavki.append(o)
        poglavja.append((naslov, odstavki))
    return poglavja


def sintetiziraj(besedilo, cilj):
    subprocess.run([sys.executable, "-m", "piper", "-m", str(GLAS), "-f", str(cilj), "--sentence-silence", "0.3", "--length-scale", "1.08"],
                   input=besedilo.encode(), check=True, capture_output=True)
    with wave.open(str(cilj)) as w:
        return w.getnframes() / w.getframerate(), w.getframerate()


def epizoda(st):
    md_datoteka = next(POD.glob(f"{st:02d}-*.md"))
    poglavja = govor(md_datoteka.read_text())
    tmp = Path(tempfile.mkdtemp(dir=POD))
    deli, casi, t = [], [], 0.0
    UVOD = 2.5  # glasba pred prvim stavkom
    t = UVOD
    for pi, (naslov, odstavki) in enumerate(poglavja):
        casi.append({"poglavje": naslov, "od": round(t, 2), "odstavki": []})
        for oi, o in enumerate(odstavki):
            f = tmp / f"{pi:02d}-{oi:02d}.wav"
            d, sr = sintetiziraj(o, f)
            casi[-1]["odstavki"].append({"od": round(t, 2), "do": round(t + d, 2), "besedilo": o[:80]})
            deli.append((f, d))
            premor = PREMOR_POGLAVJE if oi == len(odstavki) - 1 else PREMOR_ODSTAVEK
            t += d + premor
            deli.append((None, premor))
    govor_wav = tmp / "govor.wav"
    seznam = tmp / "seznam.txt"
    tisina = tmp / "tisina-{}.wav"
    vrstice = []
    for f, d in deli:
        if f is None:
            ff = Path(str(tisina).format(int(d * 1000)))
            if not ff.exists():
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r={sr}:cl=mono", "-t", str(d), str(ff)], check=True)
            f = ff
        vrstice.append(f"file '{f}'")
    seznam.write_text("\n".join(vrstice))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(seznam), "-c", "copy", str(govor_wav)], check=True)
    skupaj = t + 3.5
    glasba = KOREN / "glasba/mirna.m4a"
    # Glasba: sama na začetku, pod prvim stavkom potihne; na koncu se vrne in izzveni.
    konec = t - 1.0
    graf = (
        f"[0]adelay={int(UVOD * 1000)}|{int(UVOD * 1000)},apad=whole_dur={skupaj}[g];"
        f"[1]atrim=0:{UVOD + 6},afade=t=out:st={UVOD + 1}:d=5,volume=0.5[m1];"
        f"[1]atrim=0:6,asetpts=PTS-STARTPTS,afade=t=in:d=1.5,afade=t=out:st=3:d=3,volume=0.45,adelay={int(konec * 1000)}|{int(konec * 1000)}[m2];"
        f"[g][m1][m2]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11[a]"
    )
    cilj = POD / "posnetki" / f"{st}.m4a"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(govor_wav), "-i", str(glasba), "-filter_complex", graf,
                    "-map", "[a]", "-ar", "44100", "-ac", "2", "-c:a", "aac", "-b:a", "128k", "-t", f"{skupaj:.2f}", str(cilj)], check=True)
    (POD / "posnetki" / f"{st}.json").write_text(json.dumps({"trajanje": round(skupaj, 1), "poglavja": casi}, ensure_ascii=False, indent=1) + "\n")
    for f in tmp.iterdir():
        f.unlink()
    tmp.rmdir()

    # Odseki za kratke videe: prvi odstavek, ki se začne s »fraza«, in naslednji do 20–45 s.
    ep_dat = POD / "epizode.json"
    ep = json.loads(ep_dat.read_text())
    e = next(x for x in ep["epizode"] if x["st"] == st)
    vsi = [o for p in casi for o in p["odstavki"]]
    for od in e["odseki"]:
        fraza = od.get("fraza")
        if not fraza:
            continue
        i = next((i for i, o in enumerate(vsi) if o["besedilo"].lower().startswith(fraza.lower())), None)
        if i is None:
            print(f"  ! fraza ni najdena: {fraza}")
            continue
        zac, j = vsi[i]["od"], i
        while j + 1 < len(vsi) and vsi[j]["do"] - zac < 20 and vsi[j + 1]["do"] - zac <= 45:
            j += 1
        od["od"], od["do"] = round(max(0, zac - 0.3), 2), round(vsi[j]["do"] + 0.5, 2)
    ep_dat.write_text(json.dumps(ep, ensure_ascii=False, indent=2) + "\n")
    m, s = divmod(int(skupaj), 60)
    print(f"✓ posnetki/{st}.m4a ({m}:{s:02d})")


for a in sys.argv[1:]:
    epizoda(int(a))
