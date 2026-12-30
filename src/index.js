import Home from "./home";
import Menu from "./menu";

const tabs = {
  home: Home,
  menu: Menu,
};

let activeTab = "home";

const nav = document.querySelector("nav");
const content = document.getElementById("content");

content.innerHTML = tabs[activeTab];

nav.addEventListener("click", (event) => {
  const { target } = event;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const previouslyActive = document.querySelector('[data-active="true"]');
  previouslyActive.dataset.active = "false";
  const { tab } = target.dataset;
  target.dataset.active = "true";
  activeTab = tab;
  console.log({ activeTab });
  console.log("here", tabs[activeTab]);
  content.innerHTML = tabs[activeTab];
});
