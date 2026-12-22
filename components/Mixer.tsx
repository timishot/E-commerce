"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { picture, price, PRICE, SIZES, volume, wall, weight, type Piece, type Size } from "@/lib/clothes";
import { bottoms, cannotLayer, fix, fromQuery, good, judge, overs, same, shirts, start, toQuery, type Outfit } from "@/lib/match";
import { addOne, MAX, useBasket } from "@/lib/shop";
import Figure, { outfitName } from "./Figure";

const groups = ["Shirt", "Open on top", "Below"] as const;

export default function Mixer() {
  const params = useSearchParams();
  const [chosen, setChosen] = useState<Outfit | null>(null);
  const outfit = chosen ?? fromQuery((key) => params.get(key));
  const wear = (next: Outfit) => {
    setChosen(next);
    // Kept in the address so an outfit can be shared. It isn't a new page, so Back still leaves the way you came in
    window.history.replaceState(null, "", toQuery(next));
  };
  return <Dressing outfit={outfit} wear={wear} />;
}

export const Waiting = () => <Dressing outfit={start} wear={() => {}} />;

function Dressing({ outfit, wear }: { outfit: Outfit; wear: (o: Outfit) => void }) {
  const [group, setGroup] = useState(0);
  const { shirt, over, bottom } = outfit;
  const verdict = judge(outfit);
  const t = (verdict.loud - 1) / 9;
  const better = fix(outfit);

  useEffect(() => {
    document.documentElement.style.backgroundColor = wall(t);
    return () => { document.documentElement.style.backgroundColor = ""; };
  }, [t]);

  const another = () => {
    const i = good.findIndex((o) => same(o, outfit));
    // A step that shares no factor with the list visits every outfit before repeating
    let step = 17;
    while (good.length % step === 0) step += 2;
    let next = good[(i + step + good.length) % good.length];
    if (next.shirt === shirt) next = good[(i + step * 2 + good.length) % good.length];
    wear(next);
  };

  return (
    <div className="mixer">
      <h1 style={{ fontWeight: weight(Math.max(t, 0.12)) }}>
        <span className="one">{verdict.words[0]} </span>
        <span className="two">{verdict.words[1]}</span>
      </h1>
      <div className="wearing" role="img" aria-label={outfitName(outfit)}>
        <span className="rod" />
        <Figure outfit={outfit} sizes="(max-width: 800px) 70vw, 30vw" eager thread />
      </div>
      <div className="why">
        <p aria-live="polite">{verdict.why}</p>
        {better
          ? <button className="button" type="button" onClick={() => wear(better.outfit)}>{better.label}</button>
          : <button className="button" type="button" onClick={another}>Show me another</button>}
      </div>
      <div className="how">
        <h2>How to wear it</h2>
        <ul>{verdict.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
      </div>

      <div className="drawer">
        <div className="tabs" role="group" aria-label="What to change">
          {groups.map((g, i) => <button key={g} type="button" aria-pressed={i === group} onClick={() => setGroup(i)}>{g}</button>)}
        </div>
        <Pick label={groups[0]} on={group === 0} value={shirt.slug} items={shirts.map((p) => ({ slug: p.slug, name: p.name, src: picture(p), w: p.w, h: p.h }))}
          pick={(slug) => { const next = shirts.find((p) => p.slug === slug)!; wear({ ...outfit, shirt: next, over: over && !cannotLayer(next, over) ? over : null }); }} />
        <Pick label={groups[1]} on={group === 1} value={over?.slug ?? ""} items={[{ slug: "", name: "Nothing" }, ...overs.map((p) => ({ slug: p.slug, name: p.name, src: picture(p), w: p.w, h: p.h, no: cannotLayer(shirt, p) }))]}
          pick={(slug) => wear({ ...outfit, over: overs.find((p) => p.slug === slug) ?? null })} />
        <Pick label={groups[2]} on={group === 2} value={bottom.slug} items={bottoms} pick={(slug) => wear({ ...outfit, bottom: bottoms.find((b) => b.slug === slug)! })} />
      </div>

      <Take outfit={outfit} />
    </div>
  );
}

type Item = { slug: string; name: string; src?: string; w?: number; h?: number; no?: string };

function Pick({ label, on, value, items, pick }: { label: string; on: boolean; value: string; items: Item[]; pick: (slug: string) => void }) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // On a phone the row scrolls, so bring the chosen one into view
    const el = row.current;
    const chosen = el?.querySelector<HTMLElement>("label:has(:checked)");
    if (el && chosen) el.scrollTo({ left: chosen.offsetLeft - (el.clientWidth - chosen.offsetWidth) / 2 });
  }, [on, value]);
  return (
    <fieldset className="pick" data-on={on || undefined}>
      <legend><b>{label}</b> {items.find((i) => i.slug === value)?.name}</legend>
      <div ref={row}>
        {items.map((i) => (
          <label key={i.slug} title={i.no ? `${i.name}: ${i.no}` : i.name}>
            <input type="radio" name={label} value={i.slug} checked={i.slug === value} disabled={!!i.no} onChange={() => pick(i.slug)} aria-label={i.name} />
            {i.src ? <Image src={i.src} alt="" width={i.w} height={i.h} sizes="4rem" loading="eager" draggable={false} /> : <span>None</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Take({ outfit }: { outfit: Outfit }) {
  const [size, setSize] = useState<Size | null>(null);
  const [message, setMessage] = useState("");
  const basket = useBasket();
  const sold = [outfit.over, outfit.shirt, outfit.bottom.piece].filter((p): p is Piece => !!p);

  const add = () => {
    if (!size) return setMessage("Pick a size first.");
    const room = sold.filter((p) => (basket[`${p.slug}:${size}`] ?? 0) < MAX);
    if (!room.length) return setMessage(`That’s the most you can have in ${size}.`);
    room.forEach((p) => addOne(p.slug, size));
    setMessage(`Added in ${size}.`);
  };

  return (
    <section className="take">
      <div>
        <h2>What’s in it</h2>
        <ul>
          {sold.map((p) => (
            <li key={p.slug}><Link href={`/shop/${p.slug}`}>{p.name}</Link> <span>{price(PRICE)}</span></li>
          ))}
          {!outfit.bottom.piece && <li>{outfit.bottom.name} <span>Use your own</span></li>}
        </ul>
      </div>
      <div className="buy">
        <fieldset>
          <legend>Size</legend>
          {SIZES.map((s) => (
            <label key={s}>
              <input type="radio" name="size" value={s} checked={size === s} onChange={() => { setSize(s); setMessage(""); }} />
              <span>{s}</span>
            </label>
          ))}
        </fieldset>
        <div className="row">
          <button className="button" type="button" onClick={add}>
            {sold.length > 1 ? `Add ${sold.length === 2 ? "both" : `all ${sold.length}`} for ${price(PRICE * sold.length)}` : `Add the shirt for ${price(PRICE)}`}
          </button>
          {sold.some((p) => Object.keys(basket).some((key) => key.startsWith(`${p.slug}:`))) && <Link className="button quiet" href="/basket">View basket</Link>}
        </div>
        <p role="status">{message}</p>
      </div>
    </section>
  );
}
