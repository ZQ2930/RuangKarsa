/** Bar aksi menempel di bawah layar; `content` adalah HTML bebas (satu/dua tombol). */
export const actionBar = (content) => `<div class="action-bar">${content}</div>`;

/** Bar dengan harga di kiri dan tombol utama di kanan. */
export const priceActionBar = ({ label, price, button }) =>
  actionBar(`
    <div class="action-bar__price">
      <div class="text-muted">${label}</div>
      <div class="text-accent text-accent--lg">${price}</div>
    </div>
    <div class="action-bar__cta">${button}</div>`);
