import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { findPiece, picture, volume, wall, weight } from "@/lib/clothes";
import { posts } from "@/lib/journal";

export const metadata: Metadata = { title: "Journal", description: "How to wear, wash and choose a shirt." };

export default function Journal() {
  return (
    <div className="journal">
      <style>{`:root{--wall:${wall(0.5)}}`}</style>
      <h1>Wearing, washing, choosing</h1>
      <ul>
        {posts.map((post) => {
          const piece = findPiece(post.piece)!;
          return (
            <li key={post.slug}>
              <Link href={`/journal/${post.slug}`} style={{ background: wall(volume(piece)) }}>
                <Image src={picture(piece)} alt="" width={piece.w} height={piece.h} sizes="(max-width: 700px) 60vw, 22vw" />
                <h2 style={{ fontWeight: Math.max(weight(volume(piece)), 300) }}>{post.title}</h2>
                <p>{post.intro}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
