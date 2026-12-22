export const SIZES = ["S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

/** Everything on the rail costs the same. */
export const PRICE = 78;
export const price = (n: number) => `$${n.toLocaleString("en-US")}`;

export type Piece = {
  slug: string;
  name: string;
  /** 1 is the quietest, 10 the loudest. The rail hangs in this order. */
  loud: number;
  kind: "print" | "plain";
  sleeve: "short" | "long" | "none";
  /** Size of the cut-out picture, and where its neck is across the width. */
  w: number;
  h: number;
  neck: number;
  /** The photo already shows the top of a hanger. */
  hanger?: true;
  /** How tall it hangs beside a shirt. */
  drop?: number;
  about: string;
  details: string[];
};

export const pieces: Piece[] = [
  {
    slug: "white-band-collar-shirt", name: "White Band-Collar Shirt", loud: 1, kind: "plain", sleeve: "long", w: 732, h: 848, neck: 0.5,
    about: "The quietest thing on the rail. No collar to fold, no pattern to match, and it goes under everything else here.",
    details: ["Band collar", "Long sleeves with buttoned cuffs", "One chest pocket", "Curved hem"],
  },
  {
    slug: "sky-band-collar-shirt", name: "Sky Band-Collar Shirt", loud: 1, kind: "plain", sleeve: "long", w: 478, h: 566, neck: 0.498,
    about: "The white one with the window open. A pale blue that reads as plain until you stand next to someone in white.",
    details: ["Band collar", "Long sleeves with buttoned cuffs", "One chest pocket", "Curved hem"],
  },
  {
    slug: "charcoal-band-collar-shirt", name: "Charcoal Band-Collar Shirt", loud: 2, kind: "plain", sleeve: "short", w: 753, h: 840, neck: 0.5,
    about: "Dark, short-sleeved and calm. Wear it buttoned up to look finished, or open over a T-shirt to look like you didn’t try.",
    details: ["Band collar", "Short sleeves", "Tonal chest pocket", "Curved hem, longer at the back"],
  },
  {
    slug: "fine-stripe-shirt", name: "Fine Stripe Shirt", loud: 3, kind: "plain", sleeve: "long", w: 736, h: 845, neck: 0.496,
    about: "From across the room it’s navy. Up close it’s hundreds of thin stripes, so the noise is only for people you’re talking to.",
    details: ["Folded collar", "Long sleeves with buttoned cuffs", "White buttons", "Curved hem"],
  },
  {
    slug: "washed-denim-shirt", name: "Washed Denim Shirt", loud: 3, kind: "plain", sleeve: "long", w: 813, h: 817, neck: 0.499,
    about: "Mid-blue, already faded, and happy to sit next to any print on this rail. The one you’ll reach for most.",
    details: ["Folded collar", "Long sleeves with buttoned cuffs", "One chest pocket", "Contrast buttons"],
  },
  {
    slug: "ticking-stripe-shorts", name: "Ticking Stripe Shorts", loud: 4, kind: "plain", sleeve: "none", w: 608, h: 842, neck: 0.5, drop: 0.74,
    about: "Pinstriped like an old mattress, in the best way. They keep a loud shirt company without arguing with it.",
    details: ["Knee length", "Flat front", "Belt loops", "Shown with a woven belt"],
  },
  {
    slug: "tan-overshirt", name: "Tan Overshirt", loud: 5, kind: "plain", sleeve: "long", w: 645, h: 855, neck: 0.488,
    about: "No print at all, but a colour that gets noticed. Works as a light jacket, or as a frame for something louder underneath.",
    details: ["Folded collar", "Two flap pockets", "Long sleeves with buttoned cuffs", "Straight hem"],
  },
  {
    slug: "blossom-shirt", name: "Blossom Shirt", loud: 6, kind: "print", sleeve: "short", w: 731, h: 937, neck: 0.499, hanger: true,
    about: "Red blossom drawn thinly over white, with black buttons to hold it down. A good first print if you usually wear plain.",
    details: ["Open collar", "Short turned-up sleeves", "One chest pocket", "Black buttons"],
  },
  {
    slug: "half-and-half-shirt", name: "Half-and-Half Shirt", loud: 7, kind: "plain", sleeve: "long", w: 820, h: 942, neck: 0.491, hanger: true,
    about: "Rust on one side, blue on the other, and a pocket that swapped teams. Leave it open, because it hangs like a jacket.",
    details: ["Ribbed cloth in two colours", "Contrast chest pocket", "Long sleeves", "White T-shirt not included"],
  },
  {
    slug: "cat-crowd-top", name: "Cat Crowd Top", loud: 7, kind: "print", sleeve: "long", w: 790, h: 916, neck: 0.494,
    about: "A crowd of cats, shoulder to shoulder, and not one of them impressed. Soft mauve underneath, so it’s calmer than it sounds.",
    details: ["V-neck", "Long, loose sleeves", "Pulls on, no buttons", "Relaxed shape"],
  },
  {
    slug: "lily-shirt", name: "Lily Shirt", loud: 8, kind: "print", sleeve: "short", w: 754, h: 902, neck: 0.499, hanger: true,
    about: "White lilies as big as your hand, on cream, with green leaves that go all the way round.",
    details: ["Open collar", "Short turned-up sleeves", "One chest pocket", "Straight hem"],
  },
  {
    slug: "rose-shoulder-shirt", name: "Rose Shoulder Shirt", loud: 8, kind: "print", sleeve: "short", w: 743, h: 930, neck: 0.501, hanger: true,
    about: "All the roses are at the top, and they fall away into navy. Loud where people look, quiet where you sit down.",
    details: ["Open collar", "Short turned-up sleeves", "Print gathered at the shoulders", "Curved hem"],
  },
  {
    slug: "rose-garden-shirt", name: "Rose Garden Shirt", loud: 9, kind: "print", sleeve: "short", w: 743, h: 930, neck: 0.494, hanger: true,
    about: "Your grandmother’s curtains, and she was right. Roses edge to edge, with no gaps to rest your eyes.",
    details: ["Open collar", "Short turned-up sleeves", "All-over print", "Straight hem"],
  },
  {
    slug: "meadow-shirt", name: "Meadow Shirt", loud: 10, kind: "print", sleeve: "short", w: 729, h: 922, neck: 0.505, hanger: true,
    about: "The end of the rail. Mustard, teal, red and lilac, all talking at once. You won’t need to introduce yourself.",
    details: ["Open collar", "Short turned-up sleeves", "All-over print", "Curved hem"],
  },
];

export const findPiece = (slug: string) => pieces.find((p) => p.slug === slug);
export const picture = (p: Piece) => `/clothes/${p.slug}.webp`;
export const swatch = (p: Piece) => `/swatches/${p.slug}.webp`;

/** Lettering gets heavier as things get louder. `t` runs from 0 to 1. */
export const weight = (t: number) => Math.round(150 + t * 750);
export const volume = (p: Piece) => (p.loud - 1) / 9;

const WALL = [[0xdf, 0xe6, 0xea], [0xb9, 0xc0, 0xf2], [0xff, 0x8c, 0xc6]];

/** The wall warms up from mist, through lilac-blue, to pink. */
export function wall(t: number) {
  const at = Math.min(Math.max(t, 0), 1) * 2;
  const i = Math.min(Math.floor(at), 1);
  const mix = WALL[i].map((c, k) => Math.round(c + (WALL[i + 1][k] - c) * (at - i)));
  return `rgb(${mix.join(" ")})`;
}
