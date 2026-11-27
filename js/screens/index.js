import { renderHome } from "./home.js";
import { renderList } from "./list.js";
import { renderDetail } from "./detail.js";
import { renderProfile } from "./profile.js";
import { renderPost } from "./post.js";
import { renderPayment } from "./payment.js";
import { renderProject } from "./project.js";
import { renderDashboard } from "./dashboard.js";
import { renderReview } from "./review.js";

/** id layar -> fungsi yang mengembalikan HTML. Id harus sama dengan data/navigation.js. */
export const SCREENS = {
  home: renderHome,
  list: renderList,
  detail: renderDetail,
  profil: renderProfile,
  post: renderPost,
  pay: renderPayment,
  proyek: renderProject,
  dash: renderDashboard,
  ulas: renderReview,
};
