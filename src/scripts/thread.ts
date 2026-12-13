// The thread: a line from the timeline band through every section's marker, filling as you read.

const flow = document.getElementById("flow")!;
const thread = flow.querySelector<SVGSVGElement>(".thread")!;
const base = thread.querySelector<SVGPathElement>(".base")!;
const fill = thread.querySelector<SVGPathElement>(".fill")!;
const start = document.querySelector<HTMLElement>(".river-foot .node")!;
const nodes = [start, ...flow.querySelectorAll<HTMLElement>(".step > .node")];

interface Point {
  x: number;
  y: number;
}

let length = 0;
/** Each marker's centre, in the flow's coordinates. */
let points: Point[] = [];
/** Length along the thread at which it reaches each marker. */
let marks: number[] = [];

function center(node: HTMLElement): Point {
  const box = node.getBoundingClientRect();
  const origin = flow.getBoundingClientRect();
  return { x: box.left + box.width / 2 - origin.left, y: box.top + box.height / 2 - origin.top };
}

/**
 * A path through every marker that stays in the margins: straight down past a section, then
 * across in the empty space above the next one, then down into its marker.
 */
export function layoutThread() {
  points = nodes.map(center);
  let d = `M ${points[0].x} ${points[0].y}`;
  marks = [0];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (Math.abs(a.x - b.x) < 2) {
      d += ` L ${b.x} ${b.y}`;
    } else {
      const turn = Math.max(a.y + 20, b.y - 96);
      d += ` L ${a.x} ${turn} C ${a.x} ${turn + 40}, ${b.x} ${turn + 22}, ${b.x} ${turn + 64} L ${b.x} ${b.y}`;
    }
    // Measure the thread up to this marker, so the fill can stop exactly on it.
    fill.setAttribute("d", d);
    marks.push(fill.getTotalLength());
  }
  base.setAttribute("d", d);
  fill.setAttribute("d", d);
  length = fill.getTotalLength();
  fill.style.strokeDasharray = `${length}`;
  progress();
}

/**
 * Fill the thread up to a reading line 60% down the window. A marker lights exactly when the
 * fill reaches it, and at the bottom of the page everything is lit, so the line always arrives.
 */
function progress() {
  const origin = flow.getBoundingClientRect().top;
  const line = innerHeight * 0.6 - origin; // the reading line, in thread coordinates
  const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let filled = 0;
  if (atBottom) filled = length;
  else {
    for (let i = 0; i < points.length; i++) {
      if (line < points[i].y) {
        // Between marker i - 1 and marker i: fill that share of the stretch between them.
        if (i > 0) {
          const share = (line - points[i - 1].y) / (points[i].y - points[i - 1].y);
          filled = marks[i - 1] + Math.max(0, share) * (marks[i] - marks[i - 1]);
        }
        break;
      }
      filled = marks[i];
    }
  }
  fill.style.strokeDashoffset = `${length - filled}`;
  nodes.forEach((node, i) => node.classList.toggle("on", filled >= marks[i] - 0.5 && filled > 0));
}

// Images, web fonts, and the download buttons all arrive after the first layout and move the
// markers, so redraw on any size change instead of a fixed list of events.
let pending = false;
new ResizeObserver(() => {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    layoutThread();
  });
}).observe(document.body);
addEventListener("scroll", progress, { passive: true });
