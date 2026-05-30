import { LoginPage } from "../pages/login.js";
import { RegisterPage } from "../pages/register.js";

const routes = {
  "/": LoginPage,
  "/register": RegisterPage
};

export function router() {

  const path = window.location.pathname;

  const app = document.getElementById("app");

  const page = routes[path];

  if (!page) {
    app.innerHTML = "<h1>404</h1>";
    return;
  }

  app.innerHTML = page();
}