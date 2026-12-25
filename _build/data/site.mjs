// Site metadata, portal copy, and UI configuration for the ASOIAF wiki.

export const site = {
  name: 'A Song of Ice and Fire Wiki',
  shortName: 'ASOIAF Wiki',
  tagline: 'The Wiki of Westeros & Essos',
  description: 'An unofficial, offline fan wiki for A Song of Ice and Fire: houses, characters, places, histories, lore and the five published novels, with maps and search.',
  spoiler: 'Spoilers ahead — this wiki covers all five published novels through A Dance with Dragons.',
  footerNote: 'An unofficial, non-commercial fan wiki. A Song of Ice and Fire and its characters and places are © George R. R. Martin. Not affiliated with the author, his publishers or HBO.',
};

// The seven portals. `key` is used for the active navigation state.
export const portals = [
  {
    key: 'houses', href: 'houses.html', label: 'Houses', nav: 'Houses', title: 'Houses of Westeros',
    kicker: 'Heraldry & bloodlines', icon: 'castle', accent: '#c9a24b', count: '18 houses', cta: 'Browse the houses',
    blurb: 'From the Kings of Winter to the proudest lesser lords: the great houses and minor houses who scheme, wed and war for the Iron Throne.',
  },
  {
    key: 'characters', href: 'characters.html', label: 'Characters', nav: 'Characters', title: 'Characters of the Saga',
    kicker: 'Lords, ladies, knights & rogues', icon: 'crown', accent: '#c05a52', count: '59 biographies', cta: 'Meet the characters',
    blurb: 'Starks and Lannisters, queens and kingslayers, sworn brothers and sellswords: the people who win, lose and die in the game of thrones.',
  },
  {
    key: 'places', href: 'places.html', label: 'Places & Maps', nav: 'Places', title: 'Places of the Seven Kingdoms',
    kicker: 'Castles, cities & far shores', icon: 'tower', accent: '#6f9fc4', count: '13 places · 4 maps', cta: 'Explore the realm',
    blurb: 'From the frozen Wall to the pyramids of Meereen, with four maps from the novels to pore over in full.',
  },
  {
    key: 'books', href: 'books.html', label: 'Books', nav: 'Books', title: 'The Books',
    kicker: 'Five novels, one unfinished song', icon: 'scroll', accent: '#b58a4e', count: '5 novels', cta: 'Open the reading guide',
    blurb: 'A guide to the five published novels, from A Game of Thrones (1996) to A Dance with Dragons (2011), with chapter tables and POV breakdowns for all five.',
  },
  {
    key: 'history', href: 'history.html', label: 'History', nav: 'History', title: 'History of the Seven Kingdoms',
    kicker: 'Wars, conquests & cataclysms', icon: 'flame', accent: '#b8724a', count: '5 turning points', cta: 'Read the histories',
    blurb: 'The Doom of Valyria, Aegon’s Conquest, the Dance of the Dragons and the wars that broke the realm — the past every player remembers.',
  },
  {
    key: 'lore', href: 'lore.html', label: 'Lore', nav: 'Lore', title: 'Lore & Legends',
    kicker: 'The Watch, the gods & old magic', icon: 'comet', accent: '#8d7cc4', count: '6 studies', cta: 'Delve into the lore',
    blurb: 'The Night’s Watch and the Wall, the faiths of Westeros, the orders and brotherhoods, prophecy and the return of magic and dragons.',
  },
];

export const home = {
  kicker: 'An unofficial field guide to the Seven Kingdoms',
  title: 'A Song of Ice and Fire',
  subtitle: 'The Wiki of Westeros & Essos',
  lead: 'Winter is coming — and the game of thrones has already begun. Explore the houses, heroes, histories and hidden magic of George R. R. Martin’s world, from the Wall to the Smoking Sea.',
  spoilerNote: 'Covers all five published novels through A Dance with Dragons.',
  stats: [
    { n: '106', l: 'articles' },
    { n: '18', l: 'houses' },
    { n: '59', l: 'characters' },
    { n: '13', l: 'places' },
    { n: '5', l: 'novels' },
  ],
  startHere: [
    { slug: 'eddard-stark', kicker: 'Where it begins', blurb: 'The honourable Hand who tried to rule the Seven Kingdoms with decency — and paid for it.' },
    { slug: 'daenerys-targaryen', kicker: 'The last dragon', blurb: 'From a Dothraki wedding to a queen in Meereen: the exile who brought dragons back into the world.' },
    { slug: 'jon-snow', kicker: 'The bastard of Winterfell', blurb: 'A sworn brother of the Night’s Watch caught between his vows, the wildlings and the dark beyond the Wall.' },
    { slug: 'winterfell', kicker: 'Heart of the North', blurb: 'The ancient seat of House Stark, warmed by hot springs and defended by grey granite and old loyalty.' },
    { slug: 'roberts-rebellion', kicker: 'The war that made the present', blurb: 'How a stolen bride and a mad king toppled the Targaryens and raised Robert Baratheon to the Iron Throne.' },
    { slug: 'magic', kicker: 'The old powers wake', blurb: 'Wargs and greenseers, red priests and shadowbinders — what returned when the dragons did.' },
  ],
  shelfKicker: 'The saga',
  shelfTitle: 'Five books, one unfinished song',
  shelfNote: 'A Game of Thrones (1996) to A Dance with Dragons (2011). The sixth volume, The Winds of Winter, is still awaited; all five published novels include chapter tables and POV breakdowns here.',
};

// Character categories, in display order, with a heraldic accent colour.
export const categoryMeta = [
  { name: 'Stark', key: 'stark', color: '#a9b8c8' },
  { name: 'Lannister', key: 'lannister', color: '#c34a3e' },
  { name: 'Targaryen', key: 'targaryen', color: '#d24b42' },
  { name: 'Baratheon', key: 'baratheon', color: '#d6a22c' },
  { name: "Night's Watch", key: 'nightswatch', color: '#8494a8' },
  { name: 'Greyjoy', key: 'greyjoy', color: '#b39448' },
  { name: 'Tyrell', key: 'tyrell', color: '#559e65' },
  { name: 'Martell', key: 'martell', color: '#e08034' },
  { name: 'Arryn', key: 'arryn', color: '#5f9fd8' },
  { name: 'Tully', key: 'tully', color: '#4d82b8' },
  { name: 'Essos', key: 'essos', color: '#44aaa2' },
  { name: 'Other', key: 'other', color: '#b59d7e' },
];

export const houseFilters = [
  { key: 'all', label: 'All houses' },
  { key: 'great', label: 'Great Houses' },
  { key: 'minor', label: 'Principal & minor Houses' },
];

// Icons used for lore articles, related-page thumbnails and lore cards.
export const loreIcons = {
  'nights-watch': 'shield',
  'religions': 'crown',
  'magic': 'flame',
  'orders-and-societies': 'swordwings',
  'prophecies': 'comet',
  'dragons': 'dragonhead',
};

export const typeIcons = {
  house: 'castle',
  character: 'crown',
  place: 'tower',
  lore: 'comet',
  history: 'flame',
  book: 'scroll',
};

// Dark "book spine" accents used on the home shelf and books portal.
export const bookAccents = {
  'book-game-of-thrones': '#7d93b2',
  'book-clash-of-kings': '#c9a24b',
  'book-storm-of-swords': '#b0433e',
  'book-feast-for-crows': '#4f8a7b',
  'book-dance-with-dragons': '#b5643c',
};

// The four maps from the novels, shown on the Places portal.
export const mapGallery = [
  {
    key: 'the-north', file: 'the-north.png', title: 'The North',
    caption: 'The North, from A Game of Thrones',
    alt: 'Map of the North showing Winterfell, the Wall and the lands beyond',
  },
  {
    key: 'the-south', file: 'the-south.png', title: 'The South',
    caption: 'The South, from A Game of Thrones',
    alt: 'Map of the South showing King’s Landing, the Reach, Dorne and the western coast',
  },
  {
    key: 'beyond-the-wall', file: 'beyond-the-wall.png', title: 'Beyond the Wall',
    caption: 'The Lands Beyond the Wall, from A Storm of Swords',
    alt: 'Map of the lands beyond the Wall showing the Haunted Forest, the Frostfangs and the Frozen Shore',
  },
  {
    key: 'summer-sea', file: 'summer-sea.png', title: 'The Lands of the Summer Sea',
    caption: 'The Lands of the Summer Sea, from A Storm of Swords',
    alt: 'Map of the Summer Sea and Essos showing Braavos, Slaver’s Bay and the cities of the east',
  },
];

// Chronological ordering for the History portal (the data file is not sorted by era).
export const historyOrder = [
  'doom-of-valyria',
  'aegons-conquest',
  'dance-of-the-dragons',
  'roberts-rebellion',
  'war-of-the-five-kings',
];

export const historyEarlier = ['Dawn Age', 'Age of Heroes', 'The Long Night', 'Andal Invasion', 'The Valyrian Freehold'];

// Map each character category name to its metadata key.
export const categoryKey = {
  'Stark': 'stark', 'Lannister': 'lannister', 'Targaryen': 'targaryen', 'Baratheon': 'baratheon',
  "Night's Watch": 'nightswatch', 'Greyjoy': 'greyjoy', 'Tyrell': 'tyrell', 'Martell': 'martell',
  'Arryn': 'arryn', 'Tully': 'tully', 'Essos': 'essos', 'Other': 'other',
};

export const tierLabels = {
  great: 'Great House',
  minor: 'Principal & minor House',
};

export const credits = [
  { icon: 'shield', label: 'Icons', text: 'Icons by game-icons.net contributors', link: 'https://game-icons.net', linkText: 'CC BY 3.0', href: 'https://creativecommons.org/licenses/by/3.0/' },
  { icon: 'scroll', label: 'Fonts', text: 'Cinzel, Lora & Inter', link: 'https://openfontlicense.org', linkText: 'SIL OFL 1.1' },
  { icon: 'tower', label: 'Maps', text: 'Reproduced from the ebook editions of the novels' },
];
