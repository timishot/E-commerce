import Image from "next/image";
import { ViewTransition } from "react";
import { picture, type Piece } from "@/lib/clothes";

/** One piece of clothing on its hanger. Its height comes from --unit, the height of a shirt. */
export default function Hanging({ piece, sizes, alt = "", eager = false, travels = true }: { piece: Piece; sizes: string; alt?: string; eager?: boolean; travels?: boolean }) {
  const tall = piece.drop ?? (piece.kind === "print" || piece.hanger ? piece.h / 930 : 0.93);
  const image = (
    <Image src={picture(piece)} alt={alt} width={piece.w} height={piece.h} sizes={sizes} loading={eager ? "eager" : "lazy"} draggable={false} />
  );
  return (
    <span
      className="hanging"
      style={{ "--tall": tall, "--ratio": piece.w / piece.h, "--neck": `${piece.neck * 100}%` } as React.CSSProperties}
    >
      <svg className="hook" viewBox="0 0 120 92" aria-hidden="true">
        {!piece.hanger && !piece.drop && <path className="wood" d="M22 92C30 84 44 82 50 74q2-6 10-6t10 6c6 8 20 10 28 18Z" />}
        <path className="steel" d="M60 80V56c0-9 15-12 15-29a15 15 0 1 0-30-1" />
      </svg>
      {piece.drop && <span className="clips" />}
      {travels ? (
        <ViewTransition name={`cloth-${piece.slug}`} share="carry" default="none">{image}</ViewTransition>
      ) : (
        image
      )}
    </span>
  );
}
