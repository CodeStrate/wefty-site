import { reduceMotion } from "./motion";

// The screenshot tabs: crossfade between screens, advancing on their own while in view.

interface Shot {
  key: string;
  src: string;
  alt: string;
  caption: string;
}

const tabList = document.querySelector<HTMLElement>(".tabs")!;
const SHOTS: Shot[] = JSON.parse(tabList.dataset.shots ?? "[]");
const img = document.querySelector<HTMLImageElement>("#shot-img")!;
const cap = document.getElementById("shot-cap")!;
const tabs = [...tabList.querySelectorAll<HTMLButtonElement>("[data-shot]")];
const TAB_MS = 5000;

// Preload every screen so the first swap to each doesn't flash.
for (const shot of SHOTS) new Image().src = shot.src;

let swap = 0;
function select(tab: HTMLButtonElement) {
  const shot = SHOTS.find((item) => item.key === tab.dataset.shot);
  if (!shot) return;
  for (const other of tabs) other.setAttribute("aria-selected", String(other === tab));
  cap.textContent = shot.caption;
  if (reduceMotion) {
    img.src = shot.src;
    img.alt = shot.alt;
    return;
  }
  // Crossfade: fade out, swap the picture, fade back in.
  clearTimeout(swap);
  img.classList.add("swapping");
  swap = window.setTimeout(() => {
    img.src = shot.src;
    img.alt = shot.alt;
    img.classList.remove("swapping");
  }, 200);
}

// Auto-advance while the section is on screen; any click or key stops it for good.
let auto = !reduceMotion;
let timer = 0;
tabList.style.setProperty("--tab-ms", `${TAB_MS}ms`);
function schedule() {
  clearTimeout(timer);
  if (!auto) return;
  tabList.classList.remove("auto");
  void tabList.offsetWidth; // restart the progress bar
  tabList.classList.add("auto");
  timer = window.setTimeout(() => {
    const current = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
    select(tabs[(current + 1) % tabs.length]);
    schedule();
  }, TAB_MS);
}
function stopAuto() {
  auto = false;
  clearTimeout(timer);
  tabList.classList.remove("auto");
}
if (auto) {
  new IntersectionObserver(([entry]) => {
    if (!auto) return;
    if (entry.isIntersecting) schedule();
    else {
      clearTimeout(timer);
      tabList.classList.remove("auto");
    }
  }).observe(document.getElementById("look")!);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    stopAuto();
    select(tab);
  });
  tab.addEventListener("keydown", (event) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    stopAuto();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    next.focus();
    select(next);
  });
});
