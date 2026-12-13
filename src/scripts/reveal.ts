import { reduceMotion } from "./motion";

// Each section's content rises in once. The markers stay put, so the thread never moves.
const revealed = document.querySelectorAll(".step > :not(.node)");
if (!reduceMotion && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const element of revealed) {
    element.classList.add("reveal");
    reveal.observe(element);
  }
}
