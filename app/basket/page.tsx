import type { Metadata } from "next";
import Basket from "@/components/Basket";

export const metadata: Metadata = { title: "Basket" };
export default function BasketPage() {
  return <Basket />;
}
