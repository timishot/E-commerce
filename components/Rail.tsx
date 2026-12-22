"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { pieces, price, PRICE, volume, wall, weight } from "@/lib/clothes";
import Hanging from "./Hanging";

const LAST = pieces.length - 1;
const START = pieces.findIndex((p) => p.slug === "lily-shirt");
/** Where the rail was left, so coming back from a shirt doesn't lose your place. */
let place: number | null = null;
/** The opening ride plays once, and stops for good as soon as someone takes over. */
let ridden = false;

export default function Rail() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const goTo = useRef<(index: number) => void>(() => {});
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = track.current!;
    const page = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const items = [...el.children] as HTMLElement[];
    const cloth = items.map((li) => li.querySelector<HTMLElement>(".hanging")!);
    const title = root.current!.querySelector<HTMLElement>("h1")!;
    const bars = [...root.current!.querySelectorAll<HTMLElement>(".bars i")];
    // Every hanger is a pendulum, and no two weigh the same
    const swing = items.map((_, i) => ({ angle: 0, speed: 0, pull: 34 + ((i * 7) % 5) * 3 }));

    let centres: number[] = [];
    let ride: { index: number; from: number; to: number; start: number; time: number } | null = null;
    let glide = 0;
    let velocity = 0;
    let before = el.scrollLeft;
    let then = 0;
    let frame = 0;

    const measure = () => {
      centres = items.map((li) => li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2);
    };

    /** Which piece is in the middle, as a number with a fraction. */
    const position = () => {
      const x = el.scrollLeft;
      const next = centres.findIndex((c) => c >= x);
      if (next === -1) return LAST;
      if (next === 0) return 0;
      return next - 1 + (x - centres[next - 1]) / (centres[next] - centres[next - 1]);
    };

    const paint = () => {
      const at = position();
      place = at;
      const i = Math.min(Math.floor(at), LAST - 1);
      const loud = volume(pieces[i]) + (volume(pieces[i + 1]) - volume(pieces[i])) * (at - i);
      page.style.backgroundColor = wall(loud);
      title.style.fontWeight = String(weight(loud));
      bars.forEach((bar, k) => bar.style.setProperty("--on", String(Math.min(Math.max(at - k + 1, 0), 1))));
      // While the slider is driving, it already knows where it's going
      setCurrent(ride && ridden ? ride.index : Math.round(at));
    };

    const tick = (now: number) => {
      frame = 0;
      // Leaving the page: the rail is gone before its clean-up runs
      if (!el.isConnected) return;
      const dt = Math.min((now - then) / 1000, 0.05) || 0.016;
      then = now;
      if (ride) {
        const t = Math.min((now - ride.start) / ride.time, 1);
        const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
        el.scrollLeft = ride.from + (ride.to - ride.from) * eased;
        if (t === 1) {
          ride = null;
          ridden = true;
        }
      } else if (Math.abs(glide) > 20) {
        el.scrollLeft += glide * dt;
        glide *= Math.exp(-3.2 * dt);
      } else glide = 0;

      velocity += ((el.scrollLeft - before) / dt - velocity) * Math.min(dt * 14, 1);
      before = el.scrollLeft;
      paint();

      let moving = !!ride || !!glide || Math.abs(velocity) > 2;
      if (!still.matches) {
        const lean = Math.max(-15, Math.min(15, -velocity * 0.0075));
        swing.forEach((s, i) => {
          for (let n = 0; n < 2; n++) {
            s.speed += (-s.pull * (s.angle - lean) - 2.6 * s.speed) * (dt / 2);
            s.angle += s.speed * (dt / 2);
          }
          if (Math.abs(s.angle) + Math.abs(s.speed) > 0.2) moving = true;
          else s.angle = s.speed = 0;
          // The cloth trails a little behind the hanger
          cloth[i].style.transform = s.angle ? `rotate(${s.angle.toFixed(2)}deg) skewX(${(-s.angle * 0.35).toFixed(2)}deg)` : "";
        });
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame) return;
      then = performance.now();
      before = el.scrollLeft;
      frame = requestAnimationFrame(tick);
    };

    const travel = (index: number, time: number) => {
      glide = 0;
      if (still.matches) {
        ride = null;
        el.scrollLeft = centres[index];
        paint();
        return;
      }
      ride = { index, from: el.scrollLeft, to: centres[index], start: performance.now(), time };
      wake();
    };
    goTo.current = (index) => {
      ridden = true;
      travel(index, 380 + Math.min(Math.abs(position() - index), 8) * 110);
    };

    // Drag the rail with a mouse. Touch and trackpads already scroll it.
    let grab: { x: number; left: number; moved: boolean; last: number; time: number; speed: number } | null = null;
    const down = (e: PointerEvent) => {
      ride = null;
      ridden = true;
      glide = 0;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      grab = { x: e.clientX, left: el.scrollLeft, moved: false, last: e.clientX, time: e.timeStamp, speed: 0 };
    };
    const move = (e: PointerEvent) => {
      if (!grab) return;
      if (!grab.moved && Math.abs(e.clientX - grab.x) < 6) return;
      if (!grab.moved) {
        grab.moved = true;
        el.classList.add("dragging");
      }
      const gap = Math.max(e.timeStamp - grab.time, 1);
      grab.speed += (((grab.last - e.clientX) / gap) * 1000 - grab.speed) * 0.4;
      grab.last = e.clientX;
      grab.time = e.timeStamp;
      el.scrollLeft = grab.left + grab.x - e.clientX;
      wake();
    };
    const up = (e: PointerEvent) => {
      if (!grab) return;
      if (grab.moved) {
        if (!still.matches && e.timeStamp - grab.time < 80) glide = Math.max(-3500, Math.min(3500, grab.speed));
        // The click that follows a drag isn't a choice
        addEventListener("click", stop, { capture: true, once: true });
        setTimeout(() => removeEventListener("click", stop, { capture: true }), 50);
        el.classList.remove("dragging");
        wake();
      }
      grab = null;
    };
    const stop = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const wheel = () => {
      ride = null;
      ridden = true;
      glide = 0;
    };

    // Brushing past a hanger sets it going
    const brush = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || grab?.moved) return;
      const i = items.indexOf((e.currentTarget as HTMLElement).closest("li")!);
      swing[i].speed += Math.max(-26, Math.min(26, -e.movementX * 1.6));
      wake();
    };

    const resize = new ResizeObserver(() => {
      if (!el.isConnected) return;
      const at = Math.round(place ?? 0);
      measure();
      if (ride) ride.to = centres[ride.index];
      else {
        el.scrollLeft = centres[at];
        paint();
      }
    });

    measure();
    if (ridden) el.scrollLeft = centres[Math.round(place ?? 0)];
    else el.scrollLeft = still.matches ? centres[START] : 0;
    paint();
    // First visit: ride from the quiet end up to the loud one
    if (!ridden && !still.matches) travel(START, 2800);

    resize.observe(el);
    el.addEventListener("scroll", wake, { passive: true });
    el.addEventListener("wheel", wheel, { passive: true });
    el.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    cloth.forEach((c) => c.addEventListener("pointerenter", brush));
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      page.style.backgroundColor = "";
    };
  }, []);

  return (
    <section className="rail" ref={root} aria-label="The rail, from quiet to loud">
      <div className="stage">
        <span className="rod" />
        <ul className="track" ref={track}>
          {pieces.map((piece, i) => (
            <li key={piece.slug}>
              <Link href={`/shop/${piece.slug}`} draggable={false}>
                <Hanging piece={piece} sizes="(max-width: 700px) 75vw, 34vw" eager={i < 3 || Math.abs(i - START) < 3} />
                <span className="tag">
                  {piece.name} <b>{price(PRICE)}</b>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="dial">
        <h1>
          How loud <span>today?</span>
        </h1>
        <div className="volume">
          <span className="bars" aria-hidden="true">
            {pieces.map((p, i) => (
              <i key={p.slug} style={{ height: `${14 + (i / LAST) * 86}%` }} />
            ))}
          </span>
          <input
            type="range"
            min={0}
            max={LAST}
            value={current}
            aria-label="Volume"
            aria-valuetext={`${pieces[current].loud} out of 10, ${pieces[current].name}`}
            onChange={(e) => goTo.current(Number(e.target.value))}
          />
          <span className="ends" aria-hidden="true">
            <span>Quiet</span>
            <span>Loud</span>
          </span>
        </div>
      </div>
    </section>
  );
}
