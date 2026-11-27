/** Rupiah: 1500000 -> "Rp1.500.000" */
export const rupiah = (amount) => "Rp" + Math.round(amount).toLocaleString("id-ID");

/** Angka dengan koma desimal: (2.1) -> "2,1"; (3, 1) -> "3,0" */
export const decimalComma = (value, digits) =>
  (digits === undefined ? String(value) : value.toFixed(digits)).replace(".", ",");
