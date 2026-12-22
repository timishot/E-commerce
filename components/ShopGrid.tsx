"use client";

import Link from "next/link";
import { useState } from "react";
import { pieces, price, PRICE, type Piece } from "@/lib/clothes";
import Hanging from "./Hanging";

const filters: { label: string; test: (p: Piece) => boolean }[] = [
  { label: "Everything", test: () => true },
  { label: "Prints", test: (p) => p.kind === "print" },
  { label: "Plains and stripes", test: (p) => p.kind === "plain" },
  { label: "Short sleeves", test: (p) => p.sleeve === "short" },
  { label: "Long sleeves", test: (p) => p.sleeve === "long" },
];

export default function ShopGrid() {
  const [on, setOn] = useState(0);
  const shown = pieces.filter(filters[on].test);
  return (
    <>
      <div className="filters" role="group" aria-label="Show">
        {filters.map((f, i) => (
          <button key={f.label} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{f.label}</button>
        ))}
        <p className="sr-only" role="status">{shown.length} pieces</p>
      </div>
      <ul className="rows">
        {shown.map((piece, i) => (
          <li key={piece.slug}>
            <Link href={`/shop/${piece.slug}`}>
              <Hanging piece={piece} sizes="(max-width: 700px) 45vw, 24vw" eager={i < 4} />
              <span className="tag">{piece.name} <b>{price(PRICE)}</b></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
