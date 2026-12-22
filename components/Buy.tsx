"use client";

import Link from "next/link";
import { useState } from "react";
import { SIZES, type Piece, type Size } from "@/lib/clothes";
import { addOne, MAX, useBasket } from "@/lib/shop";

export default function Buy({ piece }: { piece: Piece }) {
  const [size, setSize] = useState<Size | null>(null);
  const [message, setMessage] = useState("");
  const basket = useBasket();
  const mine = Object.entries(basket).some(([key]) => key.startsWith(`${piece.slug}:`));

  const add = () => {
    if (!size) return setMessage("Pick a size first.");
    if ((basket[`${piece.slug}:${size}`] ?? 0) >= MAX) return setMessage(`That’s the most you can have in ${size}.`);
    addOne(piece.slug, size);
    setMessage(`Added in ${size}.`);
  };

  return (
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
        <button className="button" type="button" onClick={add}>Add to basket</button>
        {mine && <Link className="button quiet" href="/basket">View basket</Link>}
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
