/** Whether the visitor asked for less motion; every animation on the page checks it. */
export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
