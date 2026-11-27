import { subscribe } from "./state.js";
import { render } from "./app.js";
import { bindActions } from "./actions.js";

subscribe(render);   // setiap setState() -> render ulang
bindActions();
render();
