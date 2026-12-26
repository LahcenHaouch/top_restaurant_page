let activeTab = "home";

const nav = document.querySelector("nav");

nav.addEventListener("click", (event) => {
  const { target } = event;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }
  const { tab } = target.dataset;
  activeTab = tab;
  console.log({ activeTab });
});
