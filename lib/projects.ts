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
  question?: string;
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
    question: 'What keeps your savings safe?',
    decision: 'Why put a warrior on a page about savings?',
    rationale: 'The ink figure gives protection a face. Beside it, one sentence explains what happens if a key fails. The banner tells visitors they’re trying a simulation before they connect a wallet.',
    caption: 'We used a single ink drawing to tell a story about protecting savings.',
    type: 'Independent project · Landing page',
    image: '/work/kaigen.jpg',
    width: 1440, height: 850,
    url: 'https://kaigen-inky.vercel.app/',
    description: 'If someone could copy the key to your savings, what would happen next? Kaigen lets you explore how a digital vault could lock itself before real money is at stake.',
    maker: kevin,
  },
  {
    slug: 'warifu',
    title: 'Warifu',
    question: 'Would you pay this invoice?',
    decision: 'Why let the visitor make the call?',
    rationale: 'A warning is easy to skim. We put the supplier’s payment details in front of the reader, let them follow the decision and show the receipt. Now there’s a reason to look twice.',
    caption: 'A spot-the-difference exercise for teams who pay suppliers.',
    type: 'Independent project · Interactive demo',
    image: '/work/warifu.jpg',
    width: 1440, height: 850,
    url: 'https://warifu-five.vercel.app/',
    description: 'The invoice looks familiar. The bank details have changed. Warifu lets a team practise catching a misdirected payment without risking a supplier’s pay.',
    maker: kevin,
  },
  {
    slug: 'etch',
    title: 'Etch',
    question: 'Who gets credit when work travels?',
    decision: 'Why lead with the author?',
    rationale: 'We put the promise of credit in the largest type on the page. Readers can explore how it works, while people ready to try it can copy the install command without leaving the introduction.',
    caption: 'We put the person behind the work at the centre of the page.',
    type: 'Independent project · Landing page',
    image: '/work/etch.png',
    width: 1919, height: 910,
    description: 'When a piece of software changes hands, the original author can disappear from the story. Etch gives makers a way to sign their work so others can trace it back to them.',
    maker: kevin,
  },
];
