import Image from "next/image";
import { picture, type Piece } from "@/lib/clothes";
import { CUTS, judge, type Outfit } from "@/lib/match";

/** One outfit, laid out on --u: the height of a shirt. */
const tall = (p: Piece) => (p.kind === "print" || p.hanger ? p.h / 930 : 0.93);

const place = (p: Piece, scale = 1) => {
  const height = tall(p) * scale;
  const width = (height * p.w) / p.h;
  return { height, width, left: 0.5 - p.neck * width };
};
const css = ({ width, left }: { width: number; left: number }, top: number) =>
  ({ width: `calc(var(--u) * ${width.toFixed(4)})`, left: `calc(var(--u) * ${left.toFixed(4)})`, top: `calc(var(--u) * ${top})` });

const WAIST = 0.6;
const LONG = 1.72;

export default function Figure({ outfit, sizes, eager = false, thread = false }: { outfit: Outfit; sizes: string; eager?: boolean; thread?: boolean }) {
  const { shirt, over, bottom } = outfit;
  const verdict = judge(outfit);
  const loading = eager ? "eager" : "lazy";
  const s = place(shirt);
  const o = over && place(over, 1.07);
  const leg = bottom.piece ? 0.47 : 0.465;
  const cut = over ? CUTS[over.slug] * 100 : 0;
  const layer = (part: string, clip: string) =>
    over && <Image className={part} src={picture(over)} alt="" width={over.w} height={over.h} sizes={sizes} loading={loading} draggable={false} style={{ clipPath: clip }} />;

  // The thread runs from the colour in the print to the same colour on the leg
  const from = verdict.thread && [(s.left + verdict.thread[0] * s.width) * 1000, verdict.thread[1] * s.height * 1000];
  const to = [612, 1290];
  const path = from && `M${from[0].toFixed(0)} ${from[1].toFixed(0)}C${(from[0] + 210).toFixed(0)} ${(from[1] + 90).toFixed(0)} 800 ${to[1] - 230} ${to[0]} ${to[1]}`;

  return (
    <div className="figure" data-crooked={verdict.score === 0 || undefined}>
      <svg className="hook" viewBox="0 0 120 92" aria-hidden="true">
        {!shirt.hanger && <path className="wood" d="M22 92C30 84 44 82 50 74q2-6 10-6t10 6c6 8 20 10 28 18Z" />}
        <path className="steel" d="M60 80V56c0-9 15-12 15-29a15 15 0 1 0-30-1" />
      </svg>
      <div className="clothes">
        <div className="part below" key={bottom.slug} style={css({ width: leg, left: 0.5 - leg / 2 }, bottom.piece ? WAIST + 0.03 : WAIST)}>
          <Image src={bottom.src} alt="" width={bottom.w} height={bottom.h} sizes={sizes} loading={loading} draggable={false} />
        </div>
        {o && <div className="part inside" key={`${over.slug}-in`} style={css(o, 0.01)}>{layer("", `inset(0 34% 84% 34%)`)}</div>}
        <div className="part shirt" key={shirt.slug} style={{ ...css(s, 0), clipPath: o ? `inset(0 ${(1 - shirt.neck) * 100 - 27}% 0 ${shirt.neck * 100 - 27}%)` : undefined }}>
          <Image src={picture(shirt)} alt="" width={shirt.w} height={shirt.h} sizes={sizes} loading={loading} draggable={false} />
        </div>
        {o && (
          <div className="part over" key={over.slug} style={{ ...css(o, 0.01), "--neck": `${over.neck * 100}%` } as React.CSSProperties}>
            {layer("front left", `polygon(0 0, ${cut - 7}% 0, ${cut}% 12%, ${cut}% 100%, 0 100%)`)}
            {layer("front right", `polygon(100% 0, ${cut + 7}% 0, ${cut}% 12%, ${cut}% 100%, 100% 100%)`)}
          </div>
        )}
        {thread && path && (
          <svg className="thread" key={path} viewBox={`0 0 1000 ${LONG * 1000}`} aria-hidden="true">
            <mask id="sewn" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1600" height="2200"><path d={path} pathLength={1} /></mask>
            <g mask="url(#sewn)">
              <path className="under" d={path} />
              <path className={`stitch ${bottom.tone}`} d={path} />
            </g>
            <circle cx={from[0]} cy={from[1]} r="34" />
            <circle className="end" cx={to[0]} cy={to[1]} r="34" />
          </svg>
        )}
      </div>
    </div>
  );
}

export const outfitName = ({ shirt, over, bottom }: Outfit) =>
  `${shirt.name}${over ? ` under an open ${over.name}` : ""}, with ${bottom.said}`;
