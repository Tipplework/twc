import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";
import media from "@/data/media.json";
import { gsap } from "@/lib/motion";
import type { ReelShot } from "@/data/reel";
import { fragment, vertex } from "./reel-shader";

type Library = Record<string, { w: number; h: number; s: number[] }>;
const library = media as unknown as Library;
type Loaded = { texture: Texture; size: [number, number]; video?: HTMLVideoElement };
type Options = { canvas: HTMLCanvasElement; shots: ReelShot[]; pointer: boolean; onChange: (index: number) => void; onReady: () => void };

/** Runs the reel. It only knows about pixels: words, links and controls live in HomeHero. */
export function createReel({ canvas, shots, pointer, onChange, onReady }: Options) {
  const renderer = new Renderer({ canvas, dpr: Math.min(window.devicePixelRatio, 1.5), alpha: false, antialias: false, powerPreference: "high-performance" });
  const gl = renderer.gl;
  const tall = innerWidth / innerHeight < 0.8;
  const cache: (Promise<Loaded> | undefined)[] = [];
  const blank = new Texture(gl, { generateMipmaps: false });
  const uniforms = {
    uA: { value: blank }, uB: { value: blank }, uRes: { value: [1, 1] }, uSizeA: { value: [1, 1] }, uSizeB: { value: [1, 1] },
    uFocusA: { value: [0.5, 0.5] }, uFocusB: { value: [0.5, 0.5] }, uZoomA: { value: 1 }, uZoomB: { value: 1 },
    uShadeA: { value: 0 }, uShadeB: { value: 0 }, uEdge: { value: 60 },
    uDisc: { value: [[0, 0, -9, 0], [0, 0, -9, 0], [0, 0, -9, 0]] },
  };
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program: new Program(gl, { vertex, fragment, uniforms, depthTest: false }) });

  const load = (index: number) => (cache[index] ??= new Promise<Loaded>((resolve, reject) => {
    const shot = shots[index];
    if (shot.film && !(tall && shot.tallStill)) {
      const video = document.createElement("video");
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: "auto", src: `/film/${shot.film}${tall ? "-tall" : ""}.mp4` });
      const texture = new Texture(gl, { generateMipmaps: false });
      video.addEventListener("loadeddata", () => { texture.image = video; texture.needsUpdate = true; resolve({ texture, size: [video.videoWidth, video.videoHeight], video }); }, { once: true });
      video.addEventListener("error", reject, { once: true });
      video.load();
      return;
    }
    const name = tall ? shot.tall : shot.still;
    const widths = library[name].s;
    const want = innerWidth * renderer.dpr;
    const image = new Image();
    image.src = `/work/${name}-${widths.find((width) => width >= want * 0.8) ?? widths[widths.length - 1]}.webp`;
    image.decode().then(() => resolve({ texture: new Texture(gl, { image, generateMipmaps: false }), size: [image.naturalWidth, image.naturalHeight] }), reject);
  }));

  let current = 0;
  let next = 1;
  let a: Loaded | null = null;
  let b: Loaded | null = null;
  let since = 0;
  const zoomB = 1.08;
  let busy = false;
  let wanted: { to: number; x: number; y: number } | null = null;
  let playing = true;
  let seen = true;
  let dead = false;
  const unit = () => Math.max(46, Math.min(innerWidth, innerHeight) * 0.088);
  const lens = { open: 0 };
  const cut = { p: 0 };
  const at = { x: innerWidth * 0.5, y: innerHeight * 0.4 };
  const origin = { x: 0, y: 0 };
  const trail = [0, 1, 2].map(() => ({ x: at.x, y: at.y }));

  const assign = (side: "A" | "B", item: Loaded, shot: ReelShot) => {
    uniforms[`u${side}`].value = item.texture;
    uniforms[`uSize${side}`].value = item.size;
    uniforms[`uFocus${side}`].value = tall ? [0.5, 0.5] : shot.focus;
    uniforms[`uShade${side}`].value = shot.shade;
  };
  const queue = async (index: number) => {
    next = index;
    b = null;
    const item = await load(index);
    if (dead || next !== index) return;
    b = item;
    assign("B", item, shots[index]);
    if (item.video) { item.video.currentTime = 0; await item.video.play().catch(() => undefined); item.video.pause(); }
  };

  const resize = () => {
    const box = canvas.parentElement!.getBoundingClientRect();
    renderer.setSize(box.width, box.height);
    uniforms.uRes.value = [gl.canvas.width, gl.canvas.height];
  };

  const advance = async (to = (current + 1) % shots.length, x = at.x, y = at.y) => {
    // A choice made during a cut plays as soon as that cut ends.
    if (busy) { wanted = { to, x, y }; return; }
    if (!a || to === current) return;
    busy = true;
    if (next !== to || !b) await queue(to).catch(() => undefined);
    if (dead || !b) { busy = false; wanted = null; return; }
    origin.x = x; origin.y = y;
    b.video?.play().catch(() => undefined);
    onChange(to);
    gsap.fromTo(cut, { p: 0 }, { p: 1, duration: 1.5, ease: "power2.inOut", onComplete: () => {
      a?.video?.pause();
      a = b; current = to; since = 0; cut.p = 0; busy = false; lens.open = 0;
      assign("A", a!, shots[to]);
      uniforms.uZoomA.value = a!.video ? 1.02 : zoomB;
      const then = wanted;
      wanted = null;
      if (then && then.to !== to) { advance(then.to, then.x, then.y); return; }
      queue((to + 1) % shots.length).catch(() => undefined);
      if (hovering) gsap.to(lens, { open: 1, duration: 0.9, delay: 0.5, ease: "expo.out" });
    } });
  };

  const tick = (_: number, delta: number) => {
    if (!seen || !a || document.hidden) return;
    const dt = Math.min(delta / 1000, 0.1);
    if (playing && !busy) since += dt;
    if (playing && !a.video) uniforms.uZoomA.value = Math.max(1, uniforms.uZoomA.value - dt * 0.011);
    uniforms.uZoomB.value = b?.video ? 1.02 + 0.1 * (1 - cut.p) : zoomB + 0.12 * (1 - cut.p);
    for (const item of [a, b]) if (item?.video && item.video.readyState >= 2 && !item.video.paused) item.texture.needsUpdate = true;
    const scale = renderer.dpr;
    const size = unit();
    const reach = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y)) + size;
    [0, 1, 2].forEach((index) => {
      const spot = trail[index];
      const pull = 1 - Math.pow(1 - [0.2, 0.14, 0.1][index], dt * 60);
      const goalX = busy ? origin.x : at.x;
      const goalY = busy ? origin.y : at.y;
      spot.x += (goalX + (index - 1) * size * 1.4 - spot.x) * pull;
      spot.y += (goalY - spot.y) * pull;
      const p = gsap.utils.clamp(0, 1, (cut.p - index * 0.07) / 0.86);
      const grow = p * p * (3 - 2 * p);
      const radius = size * Math.max(lens.open, Math.min(1, cut.p * 8)) + reach * 1.12 * grow;
      const rim = lens.open || cut.p ? 3 + Math.sin(Math.PI * Math.min(1, p * 1.05)) * size * 1.5 : 0;
      uniforms.uDisc.value[index] = [spot.x * scale, spot.y * scale, radius > 0.5 ? radius * scale : -9, rim * scale];
    });
    uniforms.uEdge.value = (size * 0.7 + cut.p * size * 3) * scale;
    renderer.render({ scene: mesh });
    if (playing && !busy && since > shots[current].seconds) advance();
  };

  let hovering = false;
  const host = canvas.parentElement!;
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !pointer) return;
    const box = host.getBoundingClientRect();
    at.x = event.clientX - box.left; at.y = event.clientY - box.top;
    // Links and buttons need to stay readable, so the lens closes over them.
    const want = !(event.target as Element).closest("a, button");
    if (want === hovering) return;
    hovering = want;
    if (!want) { gsap.to(lens, { open: 0, duration: 0.35, ease: "power2.out", overwrite: true }); return; }
    if (!lens.open) trail.forEach((spot) => { spot.x = at.x; spot.y = at.y; });
    if (!busy) gsap.to(lens, { open: 1, duration: 0.9, ease: "expo.out", overwrite: true });
  };
  const leave = () => { hovering = false; gsap.to(lens, { open: 0, duration: 0.4, ease: "power2.out", overwrite: true }); };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  window.addEventListener("resize", resize);
  const watch = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (a?.video) { if (seen && playing) a.video.play().catch(() => undefined); else a.video.pause(); }
  });
  watch.observe(host);

  resize();
  load(0).then(async (item) => {
    if (dead) return;
    a = item;
    assign("A", item, shots[0]);
    uniforms.uZoomA.value = item.video ? 1.02 : 1.08;
    await item.video?.play().catch(() => undefined);
    if (dead) return;
    onReady();
    queue(1).catch(() => undefined);
  }).catch(() => undefined);
  gsap.ticker.add(tick);

  return {
    advance,
    setPlaying(value: boolean) { playing = value; if (a?.video) { if (value) a.video.play().catch(() => undefined); else a.video.pause(); } },
    destroy() {
      dead = true;
      gsap.ticker.remove(tick);
      gsap.killTweensOf([lens, cut]);
      watch.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
      cache.forEach((entry) => entry?.then((item) => { item.video?.pause(); item.video?.removeAttribute("src"); item.video?.load(); }).catch(() => undefined));
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
export type Reel = ReturnType<typeof createReel>;
