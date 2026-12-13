export type Developer = { name: string; github: string; email: string; avatar: string; affiliation: string; note?: string };

export const kevin: Developer = {
  name: 'Kevin Andrew',
  github: 'Andrew-Kevin-007',
  email: 'hello.edithstudio@gmail.com',
  avatar: '/work/kevin.png',
  affiliation: 'Edith Studio',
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
  design: string;
  detail: string;
  crop?: string;
  artwork?: string;
  technical: string;
  implementation: string;
  tags: string[];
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
    caption: 'We used a single ink drawing to tell a story about protecting savings.',
    type: 'Independent project · Landing page',
    image: '/work/kaigen.jpg',
    width: 1440, height: 850,
    url: 'https://kaigen-inky.vercel.app/',
    description: 'Kaigen is a rehearsal for a bad day. If the keys people use to sign transactions become vulnerable, how does a digital vault know when to change the locks?',
    design: 'Protection in ink',
    rationale: 'The warrior fills the right side of the page. The empty space opposite gives the headline room to land. A splash of red draws the eye back to the figure, while the testnet notice stays above the invitation to connect a wallet.',
    detail: 'The ink warrior and red brushstroke on Kaigen’s opening screen',
    artwork: '/work/kaigen-ink.png',
    technical: 'What triggers the lock?',
    implementation: 'On NEAR’s test network, a signature from a designated test key signals that the old signing method has failed. Once the network records that signal, anyone can trigger the switch on an enrolled vault. The vault removes its old keys and keeps a separate backup key in control. The demo uses a drill signal.',
    tags: ['NEAR testnet', 'Rust contracts', 'Wallet connection'],
    maker: kevin,
  },
  {
    slug: 'warifu',
    title: 'Warifu',
    caption: 'A spot-the-difference exercise for teams who pay suppliers.',
    type: 'Independent project · Interactive demo',
    image: '/work/warifu.jpg',
    width: 1440, height: 850,
    url: 'https://warifu-five.vercel.app/',
    description: 'A supplier sends a familiar invoice with one unfamiliar detail. Warifu shows how an AI assistant can recommend paying the wrong account, and what a payment system can check before money moves.',
    design: 'A pause before payment',
    rationale: 'The violet steps narrow towards a single decision. On the left, the headline gives away the assistant’s mistake. On the right, a short clue tells you where to look. Following the invoice turns an abstract warning into a detail you can spot.',
    detail: 'Warifu’s violet steps framing the central three-sided mark',
    crop: '50% 38% / 189% auto no-repeat',
    technical: 'Who gets the final say?',
    implementation: 'The assistant suggests a payment. A separate check compares the recipient with signed terms, invoice evidence, policy and payment history. On Arc, the vault limits how much USDC it can release and records a receipt so the team can review the decision.',
    tags: ['Arc', 'USDC payments', 'Verifiable receipts'],
    maker: kevin,
  },
  {
    slug: 'etch',
    title: 'Etch',
    caption: 'We put the person behind the work at the centre of the page.',
    type: 'Independent project · Landing page',
    image: '/work/etch.png',
    width: 1919, height: 910,
    description: 'A piece of code can pass through a dozen hands and lose its byline along the way. Etch gives developers a way to sign their work so the next person can check where it came from.',
    design: 'The byline takes the lead',
    rationale: 'We set “Verified authorship” in the largest type on the page. Colourful objects overlap the lettering like marks left by different hands. The rest of the interface stays quiet, so readers can choose between trying Etch and reading the documentation.',
    detail: 'Etch’s oversized authorship headline layered with coloured objects',
    crop: '50% 39% / 148% auto no-repeat',
    technical: 'What can a signature prove?',
    implementation: 'The design separates signing from checking. A maker starts with the install command. A reader can go straight to Verify to check a signature against the work. A matching signature links that version to a signing key. It cannot settle who first had the idea.',
    tags: ['Command-line setup', 'Digital signatures', 'Verification flow'],
    maker: kevin,
  },
];
