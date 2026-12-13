// The top bar turns solid and blurred as soon as the page scrolls.
const bar = document.querySelector<HTMLElement>(".bar")!;
const onScroll = () => bar.classList.toggle("scrolled", scrollY > 8);
onScroll();
addEventListener("scroll", onScroll, { passive: true });
