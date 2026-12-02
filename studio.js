const root = document.documentElement;
const motion = document.querySelector("#motion");
const label = document.querySelector("#motion-label");
const icon = document.querySelector("#play-icon");
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
let manualChoice = false;

function setPaused(paused) {
  root.classList.toggle("hold", paused);
  root.classList.toggle("allow-motion", !paused);
  motion.setAttribute("aria-pressed", String(paused));
  label.textContent = paused ? "Play motion" : "Pause motion";
  icon.textContent = paused ? "▷" : "Ⅱ";
}
setPaused(preference.matches);
motion.addEventListener("click", () => {
  manualChoice = true;
  setPaused(!root.classList.contains("hold"));
});
preference.addEventListener("change", () => {
  if (!manualChoice) setPaused(preference.matches);
});

const stage = document.querySelector(".stage");
stage.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse" || root.classList.contains("hold")) return;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  stage.style.setProperty("--pitch", (-4 * y) + "deg");
  stage.style.setProperty("--yaw", (6 * x) + "deg");
});
stage.addEventListener("pointerleave", () => {
  stage.style.removeProperty("--pitch");
  stage.style.removeProperty("--yaw");
});
