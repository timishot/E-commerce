import type { Metadata } from "next";
import Link from "next/link";
import { pieces, price, PRICE } from "@/lib/clothes";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="sheet">
      <h1>One rail, sorted by volume</h1>
      <p>Most shops sort shirts by type, or by what’s new. Cara sorts them by how much noise they make.</p>
      <p>There are {pieces.length} pieces. A plain white shirt hangs at one end, a shirt with every colour in the box hangs at the other, and everything else sits somewhere between.</p>
      <p>They all cost {price(PRICE)}, so the only thing left to decide is how loud you feel.</p>
      <Link className="button" href="/">Go to the rail</Link>
    </div>
  );
}
