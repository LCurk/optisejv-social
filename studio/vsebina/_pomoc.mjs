// Pomožne funkcije za zapis vsebine Studio videov (glej scripts/studio.mjs).
// Prizori: H hook, T točka, S seznam (razkrivanje), Z zaslon prave aplikacije, ST številka, PP prej in zdaj, C poziv.
// Zasloni (zasloni/studio-*.webp): studio-zaslon 1440×900, studio-pregled 1220×810, studio-urnik 1220×814,
// studio-rezervacije in studio-prisotnost 436×930 (telefon). izrez = [x, y, širina, višina] v pikslih zaslona,
// oz = označeno področje(a) v istih pikslih.
export const H = (n, p, f, o = {}) => ({ t: "hook", n, p, f, ...o });
export const T = (st, n, b, f, o = {}) => ({ t: "tocka", st, n, b, f, ...o });
export const S = (n, tocke, f, o = {}) => ({ t: "seznam", n, tocke, f, ...o });
export const Z = (zaslon, n, b, izrez, oz, o = {}) => ({ t: "zaslon", zaslon, n, b, izrez, oz, ...o });
export const ST = (stat, n, b, nad, f, o = {}) => ({ t: "stat", stat, n, b, nad, f, ...o });
export const PP = (prej, po, o = {}) => ({ t: "pp", prej, po, ...o });
export const C = (n, b, o = {}) => ({ t: "cta", n, b, ...o });

// Pogosta področja zaslonov.
export const Zs = {
  // studio-zaslon (pregled, 1440 × 900)
  pregledKartice: [280, 200, 1120, 130],
  pregledVadbe: [280, 350, 640, 550],
  pregledPozornost: [944, 350, 456, 550],
  pregledMeni: [0, 230, 240, 540],
  novTermin: [1258, 132, 142, 44],
  vodici: [16, 780, 207, 76],
  // studio-urnik (1220 × 814)
  urnikMreza: [273, 205, 507, 595],
  urnikPanel: [803, 205, 355, 595],
  urnikPrisotnost: [822, 437, 317, 45],
  urnikRezervacije: [822, 495, 317, 305],
  // studio-pregled (1220 × 810)
  p2Kartice: [275, 178, 880, 117],
  p2Vadbe: [275, 318, 500, 480],
  p2Pozornost: [798, 318, 357, 480],
  // telefona (436 × 930)
  telCelotno: [0, 0, 436, 930],
  telRezSeznam: [0, 70, 436, 560],
  telCakalna: [0, 600, 436, 250],
  telPrisSeznam: [0, 150, 436, 560],
  telPrisGumbi: [20, 560, 400, 180],
};

const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
export function V(datum, ura, steber, naslov, glasba, prizori, opis, kljucniki, o = {}) {
  const [l, m, d] = datum.split("-");
  const kratko = `${m}${d}${ura.slice(0, 2)}`;
  const slug = naslov
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 44);
  return { id: `S${l.slice(2)}${m}${d}-${ura.slice(0, 2)}`, datum, ura, steber, naslov, glasba, mapa: `${ura.slice(0, 2)}${ura.slice(3)}-${slug}`, prizori, opis, kljucniki, ...o };
}
