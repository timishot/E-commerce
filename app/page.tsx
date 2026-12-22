import Image from "next/image";
import Link from "next/link";
import Rail from "@/components/Rail";
import { pieces, price, PRICE, swatch } from "@/lib/clothes";
import { posts } from "@/lib/journal";

export default function Home() {
  return (
    <>
      <Rail />
      <section className="quilt">
        <h2>Quiet or loud, it’s {price(PRICE)}</h2>
        <p>Here’s the cloth up close, in the same order as the rail.</p>
        <ul>
          {pieces.map((p) => (
            <li key={p.slug}>
              <Link href={`/shop/${p.slug}`}>
                <Image src={swatch(p)} alt="" width={400} height={400} sizes="(max-width: 700px) 50vw, 15vw" />
                <span>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="reading">
        <h2>From the journal</h2>
        <ul>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/journal/${post.slug}`}>{post.title}</Link>
              <p>{post.intro}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
