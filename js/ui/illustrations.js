/** Ilustrasi SVG sederhana untuk tile jasa/portofolio. */

/** Pasangan warna latar [utama, sekunder]; dipilih lewat indeks (berulang tiap 6). */
export const GRADIENTS = [
  ["#1f6b43", "#4f9a6a"],
  ["#d98a2b", "#f0b45e"],
  ["#3d6f8f", "#7aa8c4"],
  ["#a5573a", "#d28b6b"],
  ["#2c5a52", "#5b9a8b"],
  ["#3b3b44", "#6b6b78"],
];

const WHITE = "#fff";
const ACCENT = "#f08a1c";

/** Gambar per nama ikon. a/b = warna gradien yang sedang dipakai. */
const DRAWINGS = {
  cam: (a, b) => `
    <rect x='24' y='38' width='52' height='34' rx='6' fill='${WHITE}'/>
    <rect x='38' y='31' width='18' height='9' rx='3' fill='${WHITE}'/>
    <circle cx='50' cy='55' r='12' fill='#24342b'/>
    <circle cx='50' cy='55' r='6' fill='${b}'/>
    <circle cx='68' cy='45' r='2.5' fill='${ACCENT}'/>`,

  box: (a, b) => `
    <path d='M28 44h44v30H28z' fill='${WHITE}'/>
    <path d='M28 44l22-12 22 12-22 10z' fill='#f3e7cf'/>
    <rect x='38' y='58' width='24' height='10' rx='2' fill='${ACCENT}'/>`,

  phone: (a, b) => `
    <rect x='34' y='20' width='32' height='60' rx='6' fill='${WHITE}'/>
    <rect x='38' y='26' width='24' height='24' rx='3' fill='${b}'/>
    <rect x='38' y='54' width='24' height='3' rx='1.5' fill='#d8ddd5'/>
    <rect x='38' y='60' width='15' height='3' rx='1.5' fill='#d8ddd5'/>
    <circle cx='56' cy='72' r='3' fill='${ACCENT}'/>`,

  web: (a, b) => `
    <rect x='18' y='28' width='64' height='44' rx='5' fill='${WHITE}'/>
    <rect x='18' y='28' width='64' height='8' rx='4' fill='#e5e9e3'/>
    <circle cx='24' cy='32' r='1.6' fill='${ACCENT}'/>
    <circle cx='29' cy='32' r='1.6' fill='${a}'/>
    <rect x='25' y='42' width='24' height='24' rx='3' fill='${b}'/>
    <rect x='54' y='44' width='21' height='4' rx='2' fill='#d8ddd5'/>
    <rect x='54' y='52' width='15' height='4' rx='2' fill='#d8ddd5'/>
    <rect x='54' y='60' width='21' height='6' rx='3' fill='${ACCENT}'/>`,

  video: (a, b) => `
    <rect x='20' y='30' width='60' height='40' rx='6' fill='${WHITE}'/>
    <path d='M44 40l17 10-17 10z' fill='${ACCENT}'/>`,

  pen: (a, b) => `
    <circle cx='50' cy='50' r='24' fill='${WHITE}'/>
    <path d='M50 33c11 4 15 15 10 26-11 0-19-7-21-15 2-6 6-10 11-11z' fill='${a}'/>
    <path d='M50 36v26' stroke='${WHITE}' stroke-width='2'/>`,

  img: (a, b) => `
    <rect x='20' y='28' width='60' height='44' rx='5' fill='${WHITE}'/>
    <circle cx='36' cy='42' r='5' fill='${ACCENT}'/>
    <path d='M24 68l20-20 12 12 8-8 12 16z' fill='${a}'/>`,
};

const artwork = (name, colorIndex) => {
  const [a, b] = GRADIENTS[colorIndex % GRADIENTS.length];
  const draw = DRAWINGS[name] || DRAWINGS.img;
  return `<svg viewBox='0 0 100 100' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
    <rect width='100' height='100' fill='${a}'/>
    <circle cx='80' cy='20' r='30' fill='${b}' opacity='.55'/>
    <circle cx='12' cy='92' r='26' fill='#fff' opacity='.1'/>
    ${draw(a, b)}
  </svg>`;
};

/** Tile ilustrasi. Ukuran diatur lewat CSS (parent) atau modifier, mis. "tile--square". */
export const tile = (name, colorIndex, extraClass = "") =>
  `<div class="tile ${extraClass}">${artwork(name, colorIndex)}</div>`;
