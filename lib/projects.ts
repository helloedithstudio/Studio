export type Developer = { name: string; github: string; email: string; bio?: string; note?: string };

export const kevin: Developer = {
  name: 'Kevin Andrew',
  github: 'Andrew-Kevin-007',
  email: 'hello.edithstudio@gmail.com',
  bio: 'Designer and developer at Edith Studio',
  note: 'I like building both sides of a screen. It keeps me honest about what happens after you click.',
};
// One uncropped screenshot per project. Use its actual dimensions for layout and sharing.
// Only add a URL once the public site has been checked. Otherwise we link to the image.
export type Project = {
  slug: string;
  title: string;
  type: string;
  caption: string;
  description: string;
  decision: string;
  rationale: string;
  image: string;
  width: number;
  height: number;
  url?: `https://${string}`;
  maker: Developer;
};

export const projects: Project[] = [
  {
    slug: 'kaigen',
    title: 'Kaigen',
    decision: 'How much needs to fit above the fold?',
    rationale: 'An ink figure takes the place of a technical diagram. The headline explains the risk, while a separate strip keeps the testnet warning visible before anyone connects a wallet.',
    caption: 'A vault explained in ink.',
    type: 'Independent project · Landing page',
    image: '/work/kaigen.jpg',
    width: 1440, height: 850,
    url: 'https://kaigen-inky.vercel.app/',
    description: 'How do you draw a vault without showing a lock? Kaigen opens with a single figure in ink. The rest of the page walks through a NEAR testnet demo, one decision at a time.',
    maker: kevin,
  },
  {
    slug: 'warifu',
    title: 'Warifu',
    decision: 'Where should the story start?',
    rationale: 'Start at the moment a supplier’s payment details change. A step-by-step sequence lets you follow that one invoice and see where a recommendation becomes a decision.',
    caption: 'Follow an invoice through a payment decision.',
    type: 'Independent project · Interactive demo',
    image: '/work/warifu.jpg',
    width: 1440, height: 850,
    url: 'https://warifu-five.vercel.app/',
    description: 'One detail on an invoice has changed. Would you catch it? Warifu lets you follow a payment from the first recommendation to the final receipt.',
    maker: kevin,
  },
  {
    slug: 'etch',
    title: 'Etch',
    decision: 'What if the reader is ready to install?',
    rationale: 'The install command sits beside the introduction, with a copy button. Someone evaluating the protocol can take the longer route through the documentation.',
    caption: 'A signature for the code you write.',
    type: 'Independent project · Landing page',
    image: '/work/etch.png',
    width: 1919, height: 910,
    description: 'Who wrote this piece of code, and when? Etch gives developers a way to sign their work and follow its history, one change at a time.',
    maker: kevin,
  },
];
