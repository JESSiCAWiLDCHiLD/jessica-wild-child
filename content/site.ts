/**
 * All homepage copy lives here. Nothing in this file is invented:
 * every claim traces to the supplied portfolio PDF or the existing
 * Framer site. Items needing Jessica's confirmation are marked with
 * a `verify` field and surfaced by the TODO audit in content/todo.ts.
 */

export const site = {
  name: 'Jessica Wild Child',
  legalName: 'Jessica Daisy Mannings',
  role: 'World-builder, multidisciplinary artist & creative director',
  email: 'mannings.jess@gmail.com',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/jessicawildchild/' },
    { label: 'X', href: 'https://x.com/jesscawildchild' },
  ],
  metaDescription:
    'Jessica Wild Child is a world-builder working across art, technology and AI — original characters, 3D, animation, AI creative workflows and websites.',
};

export const hero = {
  name: 'Jessica Wild Child',
  title: '₊⊹ WORLD-BUILDER ⊹₊',
  role: 'multidisciplinary artist & creative director',
  standfirst:
    'Exploring the intersection of art, technology and AI.',
  intro:
    'Multidisciplinary creative director and designer with 7+ years of professional experience across digital art, 3D character design, motion, brand systems, web design, visual storytelling and large-scale commissioned artwork. A First Class Fine Art graduate with strong visual judgment, translating concepts into coherent creative systems across digital, physical and emerging media.',
  primaryCta: { label: 'Explore the world', href: '#disciplines' },
  secondaryCta: { label: 'Start a project', href: '#contact' },
  // The interactive 3D mascot — replaces the two drifting cut-outs
  // that used to sit in the banner.
  model: {
    src: '/images/process/wildchild-character-3d.glb',
    alt: '3D model of the Wild Child yeti — drag to rotate',
  },
};

export const credentials = {
  groups: [
    {
      label: 'Notable commissions',
      items: [
        "St Christopher's School, Bahrain",
        // verify: confirm territory/office location for GeoBitmine
        'GeoBitmine',
        'BAYC #8420 for BitBoy Crypto (Ben Armstrong)',
      ],
    },
    {
      label: 'Notable achievements',
      items: ['BNB Hackathon winner — CoinMarketCap & Atlas track', '100+ commissioned works delivered'],
    },
    {
      label: 'Education',
      items: [
        'First Class BA (Hons) Fine Art, Loughborough University',
        'Outstanding Student Award, School of the Arts, English and Drama',
      ],
    },
    {
      label: 'Exhibited',
      items: [
        'NFT NYC, Times Square',
        'NFT SOHO, London',
        'NFT UK, London',
        'ETH Tokyo',
        'Non Fungible Conference, Lisbon',
        'Crypto-canvas solo show, Vietnam',
        'NamFungible (solo)',
      ],
    },
  ],
};

export const disciplines = [
  {
    index: '01',
    title: 'Character',
    line: 'A character is a piece of intellectual property, not a drawing.',
    items: ['Character design', 'Mascots', '3D characters', 'Character systems', 'Character families', 'Character IP'],
  },
  {
    index: '02',
    title: 'World',
    line: 'The place the character comes from is what makes it believable.',
    items: ['World building', 'Visual storytelling', 'Campaign universes', 'Narrative environments', 'Brand mythology'],
  },
  {
    index: '03',
    title: 'Space',
    line: 'Work you stand inside rather than look at.',
    items: ['Murals', 'Environmental graphics', 'Installations', 'Sculptures', 'School environments', 'Retail environments', 'Hospitality environments'],
  },
  {
    index: '04',
    title: 'Motion',
    line: 'Breath, weight and life-force — the thing that makes people stay.',
    items: ['Animation', '3D animation', 'AR', 'Mixed reality', 'Social content', 'Interactive experiences'],
  },
  {
    index: '05',
    title: 'UI/UX',
    line: 'Websites and interfaces, designed and built.',
    items: ['Website design & build', 'Interface design', 'Product UI', 'Front-end development', 'Design systems'],
  },
  {
    index: '06',
    title: 'AI',
    line: 'AI as a creative tool — always directed by hand.',
    items: ['AI creative production', 'Brand systems', 'AI-assisted animation', 'Text-to-3D characters', 'Creative workflows'],
  },
];

export const process = {
  heading: 'From idea to world',
  standfirst:
    'Commissions run as a collaboration, not a hand-off. You get the thinking as well as the artwork.',
  steps: [
    { index: '01', title: 'Discover', body: 'Understanding the place, the people and the objectives — on site wherever possible.' },
    { index: '02', title: 'Imagine', body: 'Research and sketching toward a decided direction — symbolism, character, world.' },
    { index: '03', title: 'Create', body: 'Illustration, 3D modelling and environmental design, built up to production scale.' },
    { index: '04', title: 'Bring to life', body: 'Animation, fabrication and installation — where the artwork meets the building.' },
    { index: '05', title: 'Expand', body: 'Extending the world into new campaigns and environments as it grows.' },
  ],
};

export const about = {
  heading: 'About',
  body: [
    'Jessica Mannings is a British multidisciplinary artist, creative technologist and the creator of Wild Child World.',
    'Originally trained as a painter, her practice has expanded across digital art, character design, animation, 3D and immersive environments.',
    'She works at the edge of emerging technology — experimenting with AI, 3D and new creative tools to find out what art can become, then designing and building the interfaces, UI animation and interactive prototypes that bring those ideas to life.',
    'Her work explores imagination, human psychology and the strange worlds that exist between inner experience and physical reality.',
    'Today she brings that same approach to characters, digital experiences and environments for organisations, spaces and brands.',
  ],
  credentials: [
    'First Class BA (Hons) Fine Art, Loughborough University, 2019',
    'Outstanding Student Award, School of the Arts, English and Drama',
    'Exhibited in London, New York, Tokyo, Lisbon and Vietnam',
    'Large-scale commissions for schools and companies',
    'Based in Thailand, working internationally',
  ],
  background:
    'Selected background: an early and sustained practice in crypto art, including 52+ hand-painted Bored Ape Yacht Club derivative commissions posted to collectors worldwide, and live painting at NFT UK and NFT SOHO in London.',
};

export const contact = {
  heading: 'Start a project',
  standfirst: 'Brands, studios, agencies and spaces. Tell me what you’re building and who it’s for.',
  prompts: [
    'Original characters, mascots and IP',
    '3D characters, animation and mixed reality',
    'AI creative production and workflows',
    'Content creation for social, launches and campaigns',
    'Website design, UI/UX and interactive prototypes',
    'Visual worlds for a brand or campaign',
    'Merch, collectibles and physical products',
    'Murals and environmental artwork at scale',
  ],
  availability: 'Available for commissions, retainers and collaborations. Enquiries answered within two working days.',
};

export const nav = [
  { label: 'Work', href: '#ai-workflow' },
  { label: 'Characters', href: '#dimension' },
  { label: 'Wild Child World', href: '#wild-child-world' },
  { label: 'UI/UX', href: '#ui-ux' },
  { label: 'Murals', href: '#st-christophers' },
  { label: 'About', href: '#about' },
];
