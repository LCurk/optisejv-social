# Datoteka za Metricool samo z objavami, ki jih v Metricoolu še ni.
#
#   python3 scripts/dodatne.py <commit_ze_uvozenega> <od_meseca> <do_meseca> [skupina]
#
# Primerja trenutne mesečne datoteke (razpored/metricool/mesecno/) z različico iz commita,
# ki je bila že uvožena, po ključu (datum, ura, omrežja). Izpiše vrstice, ki so nove in
# še niso minile, v razpored/metricool/dodatne/<od>-do-<do>-<skupina>.csv.
import csv, glob, io, os, subprocess, sys, datetime as D

baza, od, do = sys.argv[1:4]
skupina = sys.argv[4] if len(sys.argv) > 4 else "instagram-facebook-tiktok"
koren = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(koren)

def vrstice(besedilo):
    r = list(csv.reader(io.StringIO(besedilo.lstrip("﻿"))))
    return r[0], r[1:]

def meseci():
    y, m = map(int, od.split("-"))
    while f"{y}-{m:02d}" <= do:
        yield f"{y}-{m:02d}"
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)

kljuc = lambda h, x: tuple(x[h.index(k)] for k in ("Date", "Time", "Instagram", "Facebook", "TikTok", "LinkedIn", "Youtube"))
staro = set()
for m in meseci():
    ls = subprocess.run(["git", "ls-tree", "--name-only", baza, "razpored/metricool/mesecno/"], capture_output=True, text=True).stdout.split()
    for p in [p for p in ls if os.path.basename(p).startswith(f"{m}-{skupina}")]:
        h, r = vrstice(subprocess.run(["git", "show", f"{baza}:{p}"], capture_output=True, text=True).stdout)
        staro |= {kljuc(h, x) for x in r}

zdaj = D.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
glava, nove = None, []
for m in meseci():
    for p in sorted(glob.glob(f"razpored/metricool/mesecno/{m}-{skupina}*.csv")):
        with open(p, encoding="utf-8-sig") as f:
            h, r = vrstice(f.read())
        glava = glava or h
        nove += [x for x in r if kljuc(h, x) not in staro and f"{x[h.index('Date')]} {x[h.index('Time')]}" > zdaj]
nove.sort(key=lambda x: (x[glava.index("Date")], x[glava.index("Time")]))

os.makedirs("razpored/metricool/dodatne", exist_ok=True)
cilj = f"razpored/metricool/dodatne/{od}-do-{do}-{skupina}.csv"
# Zapis kot Metricoolova predloga: vrednosti v narekovajih, true/false brez.
def celica(v):
    return v if v in ("true", "false") else '"' + v.replace('"', '""') + '"'
with open(cilj, "w", encoding="utf-8") as f:
    f.write("﻿" + ",".join(glava) + "\n")
    for x in nove:
        f.write(",".join(celica(v) for v in x) + "\n")
print(f"✓ {cilj} ({len(nove)} novih objav)")
