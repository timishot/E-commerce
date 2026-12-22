"use client";

import Image from "next/image";
import Link from "next/link";
import { findPiece, picture, price, PRICE } from "@/lib/clothes";
import { MAX, setCount, splitKey, useBasket } from "@/lib/shop";

export default function Basket() {
  const lines = Object.entries(useBasket()).map(([key, count]) => {
    const [slug, size] = splitKey(key);
    return { key, size, count, piece: findPiece(slug)! };
  });
  const total = lines.reduce((sum, l) => sum + l.count * PRICE, 0);

  if (!lines.length)
    return (
      <div className="sheet">
        <h1>Nothing in your basket</h1>
        <p>Pick something off the rail and it will turn up here.</p>
        <Link className="button" href="/">Back to the rail</Link>
      </div>
    );

  return (
    <div className="sheet wide">
      <h1>Your basket</h1>
      <ul className="lines">
        {lines.map(({ key, piece, size, count }) => (
          <li key={key}>
            <Image src={picture(piece)} alt="" width={piece.w} height={piece.h} sizes="7rem" />
            <div>
              <Link href={`/shop/${piece.slug}`}>{piece.name}</Link>
              <p>Size {size}</p>
            </div>
            <div className="stepper" role="group" aria-label={`How many: ${piece.name}, ${size}`}>
              <button type="button" aria-label="One fewer" disabled={count === 1} onClick={() => setCount(key, count - 1)}>−</button>
              <output>{count}</output>
              <button type="button" aria-label="One more" disabled={count === MAX} onClick={() => setCount(key, count + 1)}>+</button>
            </div>
            <p className="sum">{price(PRICE * count)}</p>
            <button className="remove" type="button" aria-label={`Remove ${piece.name}, ${size}`} onClick={() => setCount(key, 0)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="total"><span>Total</span> <strong aria-live="polite">{price(total)}</strong></p>
      <p className="note">There’s no checkout on this site, so you won’t be charged. Your basket stays in this browser.</p>
    </div>
  );
}
