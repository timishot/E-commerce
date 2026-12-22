import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Buy from "@/components/Buy";
import Hanging from "@/components/Hanging";
import Ways from "@/components/Ways";
import { findPiece, picture, pieces, price, PRICE, swatch, volume, wall, weight, type Piece } from "@/lib/clothes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => pieces.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = findPiece((await params).slug);
  return piece ? { title: piece.name, description: piece.about } : {};
}

function Turn({ piece, children }: { piece: Piece; children: React.ReactNode }) {
  return (
    <Link href={`/shop/${piece.slug}`} style={{ background: wall(volume(piece)) }}>
      <Image src={picture(piece)} alt="" width={piece.w} height={piece.h} sizes="12rem" />
      <span>
        <b style={{ fontWeight: weight(volume(piece)) }}>{children}</b>
        {piece.name}
      </span>
    </Link>
  );
}

export default async function PiecePage({ params }: Props) {
  const piece = findPiece((await params).slug);
  if (!piece) notFound();
  const i = pieces.indexOf(piece);

  return (
    <>
      <style>{`:root{--wall:${wall(volume(piece))}}`}</style>
      <article className="piece" key={piece.slug}>
        <span className="rod" />
        <div className="peg">
          <Hanging piece={piece} sizes="(max-width: 800px) 85vw, 42vw" alt={`${piece.name}, seen from the front`} eager />
        </div>
        <div className="words">
          <h1 style={{ fontWeight: weight(volume(piece)) }}>{piece.name}</h1>
          <p>{piece.about}</p>
          <ul>
            {piece.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
        <div className="till">
          <Image src={swatch(piece)} alt="The cloth, close up" width={400} height={400} sizes="11rem" />
          <p className="cost">{price(PRICE)}</p>
          <Buy piece={piece} />
        </div>
      </article>
      <Ways piece={piece} />
      <nav className="turns" aria-label="Along the rail">
        {i > 0 && <Turn piece={pieces[i - 1]}>Turn it down</Turn>}
        {i < pieces.length - 1 && <Turn piece={pieces[i + 1]}>Turn it up</Turn>}
      </nav>
    </>
  );
}
