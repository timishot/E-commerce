import { findPiece, pieces, type Piece } from "./clothes";

/** What an outfit is made of: a shirt, something below it, and maybe an open shirt on top. */
export type Tone = "navy" | "blue" | "black" | "cream" | "tan" | "olive";
export type Bottom = {
  slug: string;
  name: string;
  /** How it reads in a sentence. */
  said: string;
  tone?: Tone;
  src: string;
  w: number;
  h: number;
  /** Only the shorts are on the rail. The trousers stand in for a pair you own. */
  piece?: Piece;
  hem: string;
};
export type Outfit = { shirt: Piece; over: Piece | null; bottom: Bottom };

const trousers = (tone: Tone, name: string, hem: string): Bottom => ({
  slug: tone, name, said: name.toLowerCase(), tone, src: `/bottoms/${tone}.webp`, w: 480, h: 1152, hem,
});
const shorts = findPiece("ticking-stripe-shorts")!;

export const bottoms: Bottom[] = [
  trousers("cream", "Cream trousers", "Turn the hem up once and wear them with brown sandals or loafers."),
  trousers("tan", "Tan chinos", "Turn the hem up once and wear them with white trainers."),
  trousers("olive", "Olive trousers", "Wear them with brown leather or plain canvas shoes."),
  trousers("blue", "Blue jeans", "Turn the hem up twice, and wear them with white trainers."),
  trousers("navy", "Navy trousers", "Let them touch the shoe. Brown leather looks better here than black."),
  trousers("black", "Black jeans", "Keep the shoes dark too, so your legs read as one long line."),
  { slug: shorts.slug, name: shorts.name, said: "ticking stripe shorts", src: `/clothes/${shorts.slug}.webp`, w: shorts.w, h: shorts.h, piece: shorts, hem: "Skip the socks, or make them white and pull them up on purpose." },
];

export const shirts = pieces.filter((p) => p.sleeve !== "none");

/** Buttoned shirts that can be worn open. `cut` is where the placket sits across the picture. */
export const CUTS: Record<string, number> = {
  "white-band-collar-shirt": 0.488,
  "fine-stripe-shirt": 0.486,
  "washed-denim-shirt": 0.489,
  "tan-overshirt": 0.492,
};
export const overs = shirts.filter((p) => p.slug in CUTS);

type Look = {
  /** Which colours are in the cloth, what part they are, and one clear spot to find each. */
  has: Partial<Record<Tone, { part: string; at: [number, number] }>>;
  /** The colour of the whole shirt, when it's a plain one. */
  tone?: Tone;
  light?: true;
  dark?: true;
  /** How big the pattern is. Two small ones next to each other buzz. */
  pattern?: "small" | "middle" | "big";
  /** Too bulky, or already open, so nothing goes on top. */
  outer?: string;
  hem: "curved" | "straight";
};

const looks: Record<string, Look> = {
  "white-band-collar-shirt": { has: {}, light: true, hem: "curved" },
  "sky-band-collar-shirt": { has: {}, light: true, hem: "curved" },
  "charcoal-band-collar-shirt": { has: {}, dark: true, hem: "curved" },
  "fine-stripe-shirt": { has: { navy: { part: "the stripe", at: [0.6, 0.6] } }, pattern: "small", hem: "curved" },
  "washed-denim-shirt": { has: {}, tone: "blue", hem: "curved" },
  "tan-overshirt": { has: {}, tone: "tan", outer: "It’s already the jacket", hem: "straight" },
  "blossom-shirt": { has: { black: { part: "the buttons", at: [0.504, 0.685] } }, light: true, pattern: "small", hem: "curved" },
  "half-and-half-shirt": { has: { blue: { part: "the blue side", at: [0.575, 0.478] } }, pattern: "middle", outer: "It’s already the jacket", hem: "curved" },
  "cat-crowd-top": { has: { black: { part: "the cats’ stripes", at: [0.558, 0.727] } }, pattern: "middle", outer: "The sleeves are too wide to go under", hem: "straight" },
  "lily-shirt": { has: { cream: { part: "the cloth behind the lilies", at: [0.55, 0.735] }, olive: { part: "the leaves", at: [0.571, 0.449] }, tan: { part: "the middle of each lily", at: [0.454, 0.617] } }, pattern: "big", hem: "straight" },
  "rose-shoulder-shirt": { has: { navy: { part: "the cloth under the roses", at: [0.458, 0.567] } }, dark: true, pattern: "big", hem: "curved" },
  "rose-garden-shirt": { has: { cream: { part: "the cloth between the roses", at: [0.433, 0.6] }, olive: { part: "the leaves", at: [0.512, 0.42] }, tan: { part: "the older roses", at: [0.45, 0.52] } }, pattern: "middle", hem: "straight" },
  "meadow-shirt": { has: { tan: { part: "the mustard patches", at: [0.583, 0.563] }, cream: { part: "the white flowers", at: [0.508, 0.622] }, blue: { part: "the dusty blue", at: [0.471, 0.776] } }, pattern: "big", hem: "curved" },
};

export const cannotLayer = (shirt: Piece, over: Piece) =>
  shirt === over ? "You’re already wearing it" : looks[shirt.slug].outer;

const plainName: Record<Tone, string> = { navy: "navy", blue: "blue", black: "black", cream: "cream", tan: "tan", olive: "olive" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export type Verdict = {
  /** 0 clashes, 1 is close, 2 works, 3 shares a colour. */
  score: 0 | 1 | 2 | 3;
  words: [string, string];
  why: string;
  /** The same reason in a few words. */
  brief: string;
  tips: string[];
  /** 1 to 10, like the rail. */
  loud: number;
  /** Where the thread leaves the shirt, as a share of its picture. */
  thread: [number, number] | null;
};

export function judge({ shirt, over, bottom }: Outfit): Verdict {
  const look = looks[shirt.slug];
  const print = shirt.kind === "print" || shirt.slug === "half-and-half-shirt";
  const tone = bottom.tone;
  const shared = tone && look.has[tone];
  // An open shirt covers about a third of the print, which turns it down
  const loud = over ? Math.max(over.loud, shirt.loud - (over.loud > 4 ? 1 : 2)) : shirt.loud;

  const tips = [
    over
      ? `Leave the ${over.name.toLowerCase()} open, and lay the collar underneath flat.`
      : shirt.sleeve === "short"
        ? "Undo the top button, and turn the sleeves up once."
        : shirt.slug === "cat-crowd-top" ? "Push the sleeves up to your elbows, so the shape doesn’t swallow you." : "Roll the sleeves to just below the elbow.",
    look.hem === "curved" ? "Leave the shirt out. A curved hem is cut to hang loose." : "Leave the shirt out, so the straight hem sits level over your pockets.",
    bottom.hem,
  ];
  const say = (score: Verdict["score"], words: Verdict["words"], why: string): Verdict =>
    ({ score, words, why, brief: score === 3 && shared ? `The trousers pick up the ${plainName[tone!]} in ${shared.part}.` : why.split(/(?<=\.) /)[0], tips, loud, thread: score === 3 && shared ? shared.at : null });

  const small = look.pattern && look.pattern !== "big";
  if (bottom.piece && (small || over?.slug === "fine-stripe-shirt"))
    return say(0, ["Too", "busy"], "Two small patterns next to each other start to buzz. Keep the stripes for a plain shirt or a very big print.");
  if (over?.slug === "fine-stripe-shirt" && small)
    return say(0, ["Too", "busy"], "The stripe and the print are about the same size, so they fight. Put something plain on top.");

  const top = over && looks[over.slug].tone;
  if (tone && (tone === look.tone || tone === top))
    return say(1, ["Too", "alike"], `${tone === "blue" ? "Two washes of denim" : `Two ${plainName[tone]} pieces`} that nearly match look like a mistake. Go clearly lighter or clearly darker below.`);

  if (print && (tone === "tan" || tone === "olive") && !shared)
    return say(0, ["One too", "many"], `There’s no ${plainName[tone]} in this print, so the trousers bring a new colour to a shirt that has plenty.`);

  if (shared)
    return say(3, ["Goes", "together"], `Look at ${shared.part}. That ${plainName[tone!]} is the same family as the ${bottom.said}, so the shirt chose them for you.${over ? ` The ${over.name.toLowerCase()} turns the volume down.` : ""}`);

  if (bottom.piece)
    return say(2, ["Goes", "together"], print
      ? "Thin stripes under a very big print. They’re so different in size that neither gets in the way."
      : "The shirt is plain, so the stripe gets to be the interesting part.");

  if (!print) {
    if (look.light && tone === "cream")
      return say(1, ["Very", "quiet"], "Pale on pale can look unfinished. A darker pair gives the shirt an edge to stop at.");
    if (look.dark && (tone === "black" || tone === "navy"))
      return say(1, ["Very", "quiet"], "Dark on dark hides the shape of both. Something lighter below would let you see the shirt.");
    if (over)
      return say(2, ["Goes", "together"], `Everything here is plain, so the colours do the work. ${over.name} on the outside, ${shirt.name.toLowerCase()} in the middle, ${bottom.said} below.`);
    return say(2, ["Goes", "together"], look.light
      ? `A pale shirt over ${bottom.said}: light above, darker below. It’s hard to get wrong.`
      : `Two plain pieces, clearly different in colour. ${cap(bottom.said)} let the shirt be the thing people notice.`);
  }
  const from = Object.keys(look.has).map((t) => plainName[t as Tone]);
  return say(2, ["A safe", "choice"], `${cap(bottom.said)} stay out of the way. To make it look planned, take a colour from the print instead: ${from.length > 1 ? `${from.slice(0, -1).join(", ")} or ${from.at(-1)}` : from[0]}.`);
}

export const same = (a: Outfit, b: Outfit) => a.shirt === b.shirt && a.over === b.over && a.bottom === b.bottom;

const everything: Outfit[] = shirts.flatMap((shirt) =>
  [null, ...overs].flatMap((over) => (over && cannotLayer(shirt, over) ? [] : bottoms.map((bottom) => ({ shirt, over, bottom }))))
);

/** The nearest outfit that works, changing one thing. The bottoms are easiest to swap, so they go first. */
export function fix(outfit: Outfit): { outfit: Outfit; label: string } | null {
  const near: { outfit: Outfit; label: string }[] = [
    ...bottoms.map((bottom) => ({ outfit: { ...outfit, bottom }, label: `Try ${bottom.piece ? "the " : ""}${bottom.said}` })),
    ...(outfit.over ? [{ outfit: { ...outfit, over: null }, label: `Take off the ${outfit.over.name.toLowerCase()}` }] : []),
  ].filter((o) => !same(o.outfit, outfit));
  const best = near.reduce((a, b) => (judge(b.outfit).score > judge(a.outfit).score ? b : a));
  if (judge(best.outfit).score > judge(outfit).score && judge(best.outfit).score > 1) return best;
  if (judge(outfit).score > 1 || !outfit.over) return null;
  // Two things are wrong at once, so start again from the shirt
  const alone = bottoms.map((bottom) => ({ ...outfit, over: null, bottom })).reduce((a, b) => (judge(b).score > judge(a).score ? b : a));
  return { outfit: alone, label: `Lose the layer, try ${alone.bottom.said}` };
}

/** Three ways to wear one piece, from quiet to loud. */
export function threeWays(piece: Piece): Outfit[] {
  const mine = everything
    .filter((o) => (o.shirt === piece || o.over === piece || o.bottom.piece === piece) && judge(o).score >= 2)
    .sort((a, b) => judge(a).loud - judge(b).loud || judge(b).score - judge(a).score);
  const picked: Outfit[] = [];
  const take = (list: Outfit[]) => {
    // Three different pairs of trousers say more than the same one three times
    const fresh = list.filter((o) => !picked.some((p) => same(p, o)));
    const own = (p: Outfit, o: Outfit) => (piece.sleeve === "none" ? p.shirt === o.shirt : p.bottom === o.bottom);
    const next = fresh.find((o) => !picked.some((p) => own(p, o) || (o.over && p.over === o.over && o.over !== piece))) ?? fresh.find((o) => !picked.some((p) => own(p, o))) ?? fresh[0];
    if (next) picked.push(next);
  };
  take([...mine].sort((a, b) => judge(b).loud - judge(a).loud || judge(b).score - judge(a).score));
  take(mine);
  const middle = (judge(picked[0]).loud + judge(picked[1]).loud) / 2;
  take([...mine].sort((a, b) => Math.abs(judge(a).loud - middle) - Math.abs(judge(b).loud - middle) || judge(b).score - judge(a).score));
  return picked.sort((a, b) => judge(a).loud - judge(b).loud);
}

/** Outfits that share a colour, for "Show me another". */
export const good = everything.filter((o) => judge(o).score === 3);

export const start: Outfit = { shirt: findPiece("lily-shirt")!, over: null, bottom: bottoms[2] };

export function toQuery({ shirt, over, bottom }: Outfit) {
  return `?${new URLSearchParams({ shirt: shirt.slug, ...(over && { over: over.slug }), with: bottom.slug })}`;
}

export function fromQuery(get: (key: string) => string | null): Outfit {
  const shirt = shirts.find((p) => p.slug === get("shirt")) ?? start.shirt;
  const over = overs.find((p) => p.slug === get("over")) ?? null;
  const bottom = bottoms.find((b) => b.slug === get("with")) ?? (get("shirt") ? null : start.bottom);
  const outfit = { shirt, over: over && !cannotLayer(shirt, over) ? over : null };
  if (bottom) return { ...outfit, bottom };
  // Only a shirt was asked for: dress it in its best match
  return bottoms.map((b) => ({ ...outfit, bottom: b })).reduce((a, b) => (judge(b).score > judge(a).score ? b : a));
}
