import { AGENTS, type AgentKey } from "../lib/site";
import { reduceMotion } from "./motion";

// The live timeline band: made-up projects scroll past "now", and some sessions stop at a usage
// limit and carry on in another agent.

const canvas = document.querySelector<HTMLCanvasElement>("#river")!;
const ctx = canvas.getContext("2d")!;

// The app's harness tints, so the timeline matches what Wefty shows.
const COLORS = Object.fromEntries(AGENTS.map((agent) => [agent.key, agent.color])) as Record<AgentKey, string>;
const NAMES = Object.fromEntries(AGENTS.map((agent) => [agent.key, agent.name])) as Record<AgentKey, string>;
/** Agents with a CLI, which a handoff can continue in (Cursor has none). */
const CONTINUABLE = AGENTS.filter((agent) => agent.continuable).map((agent) => agent.key) as AgentKey[];
const PROJECTS = ["ios-app", "billing-service", "acme-api", "docs-site", "infra"];
const TITLES = [
  "Offline sync conflict handling", "Proration for mid-cycle upgrades", "Per-IP rate limiting",
  "Migrate session cookies to JWT", "Fix flaky auth tests", "Quickstart rewrite",
  "Full-text search with Pagefind", "Invoice PDF rendering", "Stripe webhook idempotency",
  "Background refresh", "Inbox empty state", "Retry queue for exports", "Dark mode tokens",
  "Cold start profiling", "Release notes script", "Flaky upload on 3G",
];
const MEMORIES = ["CLAUDE.md", "AGENTS.md", "Memory Index", "Auth decisions", "API conventions", "Proration rules"];

const SPEED = 32; // px per second: quick enough to read as live, slow enough to read the titles
const BAND = 150; // width of a "day" column
const TOP = 46;

interface Session {
  memory?: false;
  start: number;
  end: number;
  kind: AgentKey;
  title: string;
  /** How far the title may run before the next session in the lane. */
  room: number;
  limited?: boolean;
  continued?: boolean;
}
interface Memory {
  memory: true;
  x: number;
  title: string;
}
interface Lane {
  name: string;
  items: (Session | Memory)[];
  next: number;
  last?: Session;
}

let width = 0;
let height = 0;
let laneH = 72;
let nowX = 0;
let camera = 1400;
let lanes: Lane[] = [];
let seed = 11;

const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = <T>(list: readonly T[]) => list[Math.floor(rand() * list.length)];
const between = (min: number, max: number) => min + rand() * (max - min);

function harness(): AgentKey {
  const r = rand();
  return r < 0.44 ? "claude" : r < 0.7 ? "codex" : r < 0.79 ? "cursor" : r < 0.89 ? "opencode" : "antigravity";
}

/** Adds sessions and memories to a lane until it reaches `until` (world x). */
function extend(lane: Lane, until: number) {
  while (lane.next < until) {
    const start = lane.next;
    const kind = harness();
    const length = between(150, 430);
    const session: Session = { start, end: start + length, kind, title: pick(TITLES), room: Infinity };
    if (lane.last) lane.last.room = start - lane.last.start - 14;
    lane.items.push(session);
    let end = session.end;
    // Some sessions stop at a usage limit and the same work continues in another agent.
    if (CONTINUABLE.includes(kind) && rand() < 0.34) {
      session.limited = true;
      // Usually Claude Code and Codex hand off to each other; any agent with a CLI can take over.
      const others = CONTINUABLE.filter((agent) => agent !== kind);
      const next: AgentKey = rand() < 0.6 ? (kind === "claude" ? "codex" : "claude") : pick(others);
      const after: Session = {
        start: end + 40,
        end: end + 40 + between(150, 330),
        kind: next,
        title: session.title,
        continued: true,
        room: Infinity,
      };
      session.room = after.start - start - 14;
      lane.items.push(after);
      lane.last = after;
      end = after.end;
    } else {
      lane.last = session;
    }
    if (rand() < 0.7) lane.items.push({ memory: true, x: start + between(20, length), title: pick(MEMORIES) });
    lane.next = end + between(90, 320);
  }
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  nowX = Math.round(width * 0.8);
  const count = width < 860 ? 3 : 4;
  laneH = (height - TOP - 20) / count;
  while (lanes.length < count) {
    lanes.push({ name: PROJECTS[lanes.length], items: [], next: camera - width - between(0, 300) });
  }
  lanes.length = count;
  for (const lane of lanes) extend(lane, camera + width);
}

const screenX = (worldX: number) => worldX - camera + nowX;

function label(text: string, x: number, y: number, alpha: number) {
  ctx.globalAlpha = alpha;
  ctx.fillText(text, x, y);
  ctx.globalAlpha = 1;
}

/** An expanding, fading ring: `t` runs from 0 (start) to 1 (gone). */
function ring(x: number, y: number, t: number, rgb: string) {
  ctx.strokeStyle = `rgba(${rgb},${0.9 * (1 - t)})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 5 + t * 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = `rgba(${rgb},${0.35 * (1 - t)})`;
  ctx.beginPath();
  ctx.arc(x, y, 5 + t * 10, 0, Math.PI * 2);
  ctx.fill();
}

function draw(time: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.textBaseline = "middle";

  // Day columns, like the app's timeline.
  const first = Math.floor((camera - nowX) / BAND);
  for (let i = first; screenX(i * BAND) < width; i++) {
    if (i % 2 === 0) continue;
    ctx.fillStyle = "rgba(170,166,176,0.03)";
    ctx.fillRect(screenX(i * BAND), TOP - 10, BAND, height - TOP);
  }

  lanes.forEach((lane, index) => {
    const y = TOP + index * laneH;
    ctx.fillStyle = "rgba(170,166,176,0.09)";
    ctx.fillRect(0, y + laneH - 1, width, 1);

    for (const item of lane.items) {
      ctx.font = '500 11.5px "Inter", ui-sans-serif, system-ui, sans-serif';
      if (item.memory) {
        const x = screenX(item.x);
        if (item.x > camera || x < -200) continue;
        const my = y + laneH - 16;
        ctx.save();
        ctx.translate(x, my);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = "rgba(229,166,178,0.6)";
        ctx.lineWidth = 1.4;
        ctx.strokeRect(-3.5, -3.5, 7, 7);
        ctx.restore();
        ctx.fillStyle = "#aaa6b0";
        label(item.title, x + 10, my, 0.6);
        continue;
      }
      if (item.start > camera) continue;
      const x0 = screenX(item.start);
      const x1 = screenX(Math.min(item.end, camera));
      if (x1 < -300) continue;
      const by = y + 30;

      ctx.fillStyle = COLORS[item.kind];
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.roundRect(x0, by - 4, Math.max(6, x1 - x0), 8, 4);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Titles stop short of the next session in the lane.
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, by - 26, item.room, 20);
      ctx.clip();
      ctx.fillStyle = "#faf8fa";
      label(item.continued ? `${item.title} · continued in ${NAMES[item.kind]}` : item.title, x0, by - 15, 0.62);
      ctx.restore();

      if (item.end > camera && !reduceMotion) {
        const pulse = 0.5 + 0.5 * Math.sin(time / 260);
        ctx.fillStyle = COLORS[item.kind];
        ctx.globalAlpha = 0.25 + 0.35 * pulse;
        ctx.beginPath();
        ctx.arc(x1, by, 7 + 3 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (item.limited && item.end <= camera) {
        // The stop: a crimson tick, then a cyan handoff link to where the next agent picks up.
        const xe = screenX(item.end);
        const since = (camera - item.end) / SPEED; // seconds since the limit was hit
        if (since < 1.4 && !reduceMotion) ring(xe + 3, by, since / 1.4, "186,20,52");
        ctx.fillStyle = "#ba1434";
        ctx.fillRect(xe + 2, by - 9, 2.5, 18);
        ctx.font = '500 10.5px "Geist Mono", ui-monospace, monospace';
        ctx.fillStyle = "#e5a6b2";
        label("usage limit", xe + 8, by + 15, Math.min(0.9, since * 1.5));
        ctx.strokeStyle = "#1fcee7";
        ctx.globalAlpha = 0.85;
        ctx.setLineDash([3, 4]);
        ctx.lineDashOffset = reduceMotion ? 0 : -time / 45; // the dashes march toward the next agent
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(xe + 6, by);
        ctx.lineTo(Math.min(screenX(item.end + 40), nowX), by);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineDashOffset = 0;
        ctx.globalAlpha = 1;
      }

      if (item.continued && !reduceMotion) {
        // The next agent picks up: a cyan glow where its session begins.
        const since = (camera - item.start) / SPEED;
        if (since >= 0 && since < 1.6) ring(x0, by, since / 1.6, "31,206,231");
      }
    }
  });

  // Lane names, over a fade so titles never cover them.
  const fade = ctx.createLinearGradient(0, 0, width * 0.2, 0);
  fade.addColorStop(0, "rgba(11,11,13,0.95)");
  fade.addColorStop(0.75, "rgba(11,11,13,0.6)");
  fade.addColorStop(1, "rgba(11,11,13,0)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, width * 0.2, height);
  // Lane names sit on a small ink plate, so session titles running under them stay out of the way.
  ctx.font = '500 11px "Geist Mono", ui-monospace, monospace';
  lanes.forEach((lane, index) => {
    const x = Math.max(16, width * 0.1);
    const y = TOP + index * laneH + 30;
    const w = ctx.measureText(lane.name).width;
    ctx.fillStyle = "rgba(11,11,13,0.92)";
    ctx.beginPath();
    ctx.roundRect(x - 8, y - 11, w + 16, 22, 6);
    ctx.fill();
    ctx.fillStyle = "#aaa6b0";
    label(lane.name, x, y, 0.9);
  });

  // The now line.
  ctx.strokeStyle = "rgba(31,206,231,0.35)";
  ctx.setLineDash([2, 5]);
  ctx.beginPath();
  ctx.moveTo(nowX + 0.5, 10);
  ctx.lineTo(nowX + 0.5, height);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '500 10px "Geist Mono", ui-monospace, monospace';
  ctx.fillStyle = "#1fcee7";
  label("now", nowX + 6, 18, 0.75);
}

function prune() {
  const limit = camera - nowX - 600;
  for (const lane of lanes) {
    lane.items = lane.items.filter((item) => (item.memory ? item.x : item.end) > limit);
    extend(lane, camera + width);
  }
}

let visible = true;
let last = 0;
let frames = 0;
function frame(time: number) {
  requestAnimationFrame(frame);
  if (document.hidden || !visible) {
    last = 0;
    return;
  }
  // First frame (or back from hidden): just note the time, so the next frame has a real delta.
  if (!last) {
    last = time;
    return;
  }
  const delta = Math.min(time - last, 100);
  if (delta < 1000 / 40) return; // ~40 fps is plenty for a slow drift
  last = time;
  camera += (SPEED * delta) / 1000;
  if (++frames % 120 === 0) prune();
  draw(time);
}

resize();
draw(0);
addEventListener("resize", () => {
  resize();
  draw(performance.now());
});
if (!reduceMotion) {
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(canvas);
  requestAnimationFrame(frame);
}
