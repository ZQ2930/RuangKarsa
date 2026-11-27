import { icon } from "../ui/icons.js";

/** Deretan `count` bintang kecil berwarna aksen. */
export const ratingStars = (count) =>
  `<span class="rating-tag">${icon("star").repeat(count)}</span>`;
