/** Avatar wajah ilustrasi (5 varian). Ukuran lewat modifier: "52" | "56" | "72" (default 46px). */

const SKIN       = ["#f1c9a5", "#d9a577", "#e8b98f", "#c68a5e", "#f0c3a0"];
const HAIR       = ["#2a1a14", "#1d1612", "#3a2a20", "#4a2b1b", "#15110f"];
const BACKGROUND = ["#cfe3d2", "#f6dfba", "#d3e2ea", "#ecd1c3", "#d6e0c9"];
const SHIRT      = ["#1f6b43", "#3d6f8f", "#a5573a", "#d98a2b", "#2c5a52"];
const HIJAB      = "#2c5a52";

export const avatar = (variant, size = "") => {
  const i = variant % 5;
  const skin = SKIN[i];
  const hair = HAIR[i];

  // Rambut/kerudung di belakang kepala
  const backHair = [
    `<path d='M13 24c0-13 4-17 11-17s11 4 11 17v11H13z' fill='${hair}'/>`,
    "",
    `<path d='M10 40c0-18 4-31 14-31s14 13 14 31z' fill='${HIJAB}'/>`,
    `<path d='M14 20c0-9 4-13 10-13s10 4 10 13v10h-4V20H18v10h-4z' fill='${hair}'/>`,
    "",
  ][i];

  // Poni/rambut di depan (varian 5 memakai kacamata)
  const frontHair = [
    `<path d='M15 20c1-8 5-10 9-10s8 2 9 10c-3-3-15-3-18 0z' fill='${hair}'/>`,
    `<path d='M15 20c0-8 4-11 9-11s9 3 9 11c-3-3-15-3-18 0z' fill='${hair}'/>`,
    `<path d='M15.5 21c0-8 3.5-12 8.5-12s8.5 4 8.5 12c-3-3.5-14-3.5-17 0z' fill='${HIJAB}'/>`,
    `<path d='M15 20c1-8 5-10 9-10s8 2 9 10c-4-2-14-2-18 0z' fill='${hair}'/>`,
    `<path d='M15 20c0-7 4-11 9-11s9 4 9 11c-3-3-15-3-18 0z' fill='${hair}'/>
     <g fill='none' stroke='#222' stroke-width='1'><circle cx='20.5' cy='22' r='3'/><circle cx='27.5' cy='22' r='3'/><path d='M23.5 22h1'/></g>`,
  ][i];

  const headRadius = i === 2 ? 7.5 : 9;

  return `<div class="avatar ${size ? `avatar--${size}` : ""}">
    <svg viewBox='0 0 48 48' aria-hidden='true'>
      <rect width='48' height='48' fill='${BACKGROUND[i]}'/>
      ${backHair}
      <path d='M6 48c0-9 8-13 18-13s18 4 18 13z' fill='${SHIRT[i]}'/>
      <rect x='21' y='29' width='6' height='7' fill='${skin}'/>
      <circle cx='24' cy='22' r='${headRadius}' fill='${skin}'/>
      ${frontHair}
      <circle cx='20.5' cy='22' r='1.1' fill='#2a1a14'/>
      <circle cx='27.5' cy='22' r='1.1' fill='#2a1a14'/>
      <path d='M21.5 26.5q2.5 2 5 0' stroke='#8a4b3a' stroke-width='1.1' fill='none' stroke-linecap='round'/>
    </svg>
  </div>`;
};
