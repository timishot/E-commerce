export type Post = { slug: string; title: string; intro: string; piece: string; pairs: string[]; body: { heading?: string; text: string }[] };

export const posts: Post[] = [
  {
    slug: "how-to-wear-a-loud-shirt",
    title: "How to wear a loud shirt",
    intro: "Let the shirt do the talking, and give everything else a night off.",
    piece: "meadow-shirt",
    pairs: ["meadow-shirt", "ticking-stripe-shorts", "washed-denim-shirt"],
    body: [
      { text: "A loud shirt is one decision. Once you’ve made it, the rest of the outfit is easy, because its only job is to stay out of the way." },
      { heading: "Take a colour from the print", text: "Look for the darkest colour in the pattern and wear your trousers in that. The Rose Shoulder Shirt is mostly navy, so navy trousers make the roses look planned." },
      { heading: "One pattern, or two very different ones", text: "If you want to mix, change the scale. Big flowers sit well beside thin stripes, because your eye never mixes them up. Two medium prints will fight." },
      { heading: "Open it up", text: "If a full print feels like too much, leave it unbuttoned over a plain T-shirt. You keep the colour and lose about half the volume." },
    ],
  },
  {
    slug: "keep-the-colour-in-a-print",
    title: "Keep the colour in a print",
    intro: "Prints fade from washing and sun more than from wearing. Both are easy to fix.",
    piece: "rose-garden-shirt",
    pairs: ["rose-garden-shirt", "lily-shirt", "blossom-shirt"],
    body: [
      { text: "Always read the label inside the shirt first. If it says something different from this page, the label wins." },
      { heading: "Wash it less, and inside out", text: "Turn the shirt inside out so the printed side doesn’t rub against everything else. Cool water and a gentle cycle are kinder to colour than a hot one." },
      { heading: "Dry it in the shade", text: "Direct sun bleaches cloth. Hang the shirt by its shoulders, somewhere with moving air and no sun, and it will need less ironing too." },
      { heading: "Iron the back of the print", text: "Keep it inside out, start on a low heat, and go over it while it’s slightly damp." },
    ],
  },
  {
    slug: "band-collar-or-folded",
    title: "Band collar, or folded?",
    intro: "The collar changes a plain shirt more than the colour does.",
    piece: "white-band-collar-shirt",
    pairs: ["white-band-collar-shirt", "charcoal-band-collar-shirt", "fine-stripe-shirt"],
    body: [
      { text: "With a print, nobody looks at the collar. With a plain shirt, it’s the first thing they see." },
      { heading: "Band collars look calm", text: "There’s nothing to fold, so the neck stays clean, buttoned or not. They sit flat under a jacket or an overshirt, and they never need a tie." },
      { heading: "Folded collars look ready", text: "They frame your face and take a tie if you need one. On a fine stripe or on denim, a folded collar keeps the shirt from looking like nightwear." },
      { heading: "If you’re buying one", text: "Pick the band collar if you mostly layer. Pick the folded one if you mostly wear a shirt on its own." },
    ],
  },
];

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
