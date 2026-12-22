import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hanging from "@/components/Hanging";
import { findPiece, price, PRICE, volume, wall } from "@/lib/clothes";
import { findPost, posts } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  return post ? { title: post.title, description: post.intro } : {};
}

export default async function PostPage({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <style>{`:root{--wall:${wall(volume(findPiece(post.piece)!))}}`}</style>
      <article className="post">
        <h1>{post.title}</h1>
        <p className="lead">{post.intro}</p>
        {post.body.map((part) => (
          <section key={part.text}>
            {part.heading && <h2>{part.heading}</h2>}
            <p>{part.text}</p>
          </section>
        ))}
      </article>
      <section className="shop seen">
        <h2>The ones we mentioned</h2>
        <ul className="rows three">
          {post.pairs.map((slug) => {
            const piece = findPiece(slug)!;
            return (
              <li key={slug}>
                <Link href={`/shop/${slug}`}>
                  <Hanging piece={piece} sizes="(max-width: 700px) 45vw, 24vw" />
                  <span className="tag">{piece.name} <b>{price(PRICE)}</b></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
