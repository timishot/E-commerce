import Link from "next/link";
import { wall, weight, type Piece } from "@/lib/clothes";
import { judge, threeWays, toQuery, type Outfit } from "@/lib/match";
import Figure from "./Figure";

const title = (piece: Piece, { shirt, over, bottom }: Outfit) =>
  over === piece ? `Open over the ${shirt.name}`
    : bottom.piece === piece ? `With the ${shirt.name}`
    : over ? `Under the ${over.name}`
    : `With ${bottom.said}`;

/** Three outfits built around one piece, from quiet to loud. */
export default function Ways({ piece }: { piece: Piece }) {
  return (
    <section className="ways">
      <h2>Three ways to wear it</h2>
      <ul>
        {threeWays(piece).map((outfit) => {
          const { loud, brief } = judge(outfit);
          const t = (loud - 1) / 9;
          return (
            <li key={toQuery(outfit)} style={{ background: wall(t) }}>
              <Link href={`/match${toQuery(outfit)}`}>
                <Figure outfit={outfit} sizes="(max-width: 800px) 60vw, 20vw" eager />
                <h3 style={{ fontWeight: weight(Math.max(t, 0.12)) }}>{title(piece, outfit)}</h3>
                <p>{brief}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
