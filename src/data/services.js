import niches from '../assets/images/g-niches.jpg';
import mirror from '../assets/images/g-mirror.jpg';
import nook from '../assets/images/g-nook.jpg';
import table from '../assets/images/g-table.jpg';
import fkCoffee from '../assets/images/fk-coffee.jpg';
import fkIdli from '../assets/images/fk-idli.jpg';
import cafeInterior from '../assets/images/cafe-interior.jpg';

// The two places under the FIKO roof. Each has its own page (#filter-kafe, #cafe).
// To add photos: import them above and add to `photos`; add dishes to `menu`.
export const venues = [
  {
    id: 'filter-kafe',
    href: '#filter-kafe',
    name: 'FIKO Filter Kafe',
    tagline: 'The art of fine filter coffee',
    short: 'Proper South Indian filter coffee with dosas and our special idlis.',
    intro:
      'Where every drop reflects heritage and precision. FIKO Filter Kafe serves filter coffee the traditional way, alongside South Indian favourites made fresh.',
    cover: fkCoffee,
    photos: [
      { src: fkCoffee, alt: 'FIKO Filter Kafe — the art of fine filter coffee' },
      { src: fkIdli, alt: 'South Indian special idlis: ghee podi thatt idli and button ghee podi idli' },
    ],
    menu: [
      { name: 'Filter coffee', text: 'Slow-brewed decoction, frothed and poured the traditional way.' },
      { name: 'Ghee podi thatt idli', text: 'A soft, flat idli generously coated in podi and ghee.' },
      { name: 'Button ghee podi idli', text: 'Bite-sized idlis tossed in ghee and podi.' },
      { name: 'Dosa', text: 'Crisp, golden dosas served with chutney and sambar.' },
    ],
  },
  {
    id: 'cafe',
    href: '#cafe',
    name: 'FIKO Café',
    tagline: 'Your everyday café',
    short: 'Pizzas, desserts, coolers and all the café classics.',
    intro:
      'The FIKO café is for long, easy afternoons — pizzas to share, something sweet, a cold drink and a good seat.',
    cover: cafeInterior,
    photos: [
      { src: cafeInterior, alt: 'Inside the FIKO café — warm lighting, a flowing fabric ceiling and stone-patterned floor' },
      { src: table, alt: 'A FIKO table with pizzas, a dessert and drinks' },
    ],
    menu: [
      { name: 'Pizzas', text: 'Made for the middle of the table.' },
      { name: 'Desserts', text: 'Something sweet to end on.' },
      { name: 'Coolers & mocktails', text: 'Cold drinks for warm days.' },
      { name: 'Café classics', text: 'Coffee, shakes and small bites.' },
    ],
  },
];

// The experiences FIKO is built around, taken from the FIKO story and journal.
export const services = [
  {
    id: 'coffee',
    title: 'Authentic filter coffee',
    text: 'Inspired by traditional coffee culture — slow-brewed, poured warm, best shared over a long conversation.',
    image: niches,
  },
  {
    id: 'food',
    title: 'Good food, together',
    text: 'Plates made for the middle of the table. Pizzas, small bites and desserts to pass around.',
    image: table,
  },
  {
    id: 'dates',
    title: 'Café dates',
    text: 'Glowing walls, soft lamps and quiet corners — an easy place to sit across from someone and stay a while.',
    image: mirror,
  },
  {
    id: 'sundays',
    title: 'Slow Sundays',
    text: 'Low wooden tables and long afternoons. Bring the people you like and let the day go by.',
    image: nook,
  },
];

// Party hall bookings
export const eventTypes = [
  'Birthday party',
  'Engagement or wedding function',
  'Family get-together',
  'Corporate event or meeting',
  'Other function',
];

export const timeSlots = ['Morning', 'Afternoon', 'Evening'];

// "The Story of FIKO"
export const story = {
  title: 'The Story of FIKO',
  opening: 'Every great place begins with an idea.',
  paragraphs: [
    'Ours started with an old factory and a vision to create something different.',
    'We wanted to transform this space into more than just a café — a place where good food, authentic filter coffee and memorable experiences come together.',
    'Inspired by traditional coffee culture, we built FIKO around warmth, creativity and a love for bringing people together.',
    'What was once an old factory is now a place filled with life, conversations and coffee.',
  ],
};
