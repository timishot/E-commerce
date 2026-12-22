import type { Metadata } from "next";
import ShopGrid from "@/components/ShopGrid";
import { price, PRICE } from "@/lib/clothes";

export const metadata: Metadata = { title: "Shop", description: "Every piece on the Cara rail, from quiet to loud." };

export default function Shop() {
  return (
    <div className="shop">
      <h1>All of it, {price(PRICE)} each</h1>
      <ShopGrid />
    </div>
  );
}
