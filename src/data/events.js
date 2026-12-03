import fkCoffee from '../assets/images/fk-coffee.jpg';
import fkIdli from '../assets/images/fk-idli.jpg';
import table from '../assets/images/g-table.jpg';
import hall from '../assets/images/g-hall.jpg';
import corner from '../assets/images/moment-corner.jpg';
import cafeInterior from '../assets/images/cafe-interior.jpg';
import front from '../assets/images/hero-image.jpg';

// Photos the admin demo can pick from (the real version uploads straight to Sanity)
export const photoLibrary = [
  { id: 'cafe', label: 'Café interior', src: cafeInterior },
  { id: 'corner', label: 'Filter coffee corner', src: corner },
  { id: 'hall', label: 'The long hall', src: hall },
  { id: 'table', label: 'Pizza table', src: table },
  { id: 'coffee', label: 'Filter coffee poster', src: fkCoffee },
  { id: 'idli', label: 'Special idli poster', src: fkIdli },
  { id: 'front', label: 'Café front', src: front },
];

export const venueOptions = ['FIKO Filter Kafe', 'FIKO Café', 'Party hall', 'All of FIKO Square'];

/** Shift today's date by n days → YYYY-MM-DD, so the demo always has both upcoming and past events. */
const offset = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  const pad = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// SAMPLE events for the demo only — the client replaces these from the admin page.
export const sampleEvents = [
  {
    id: 's1',
    title: 'Filter coffee tasting evening',
    date: offset(9),
    time: '6:00 PM',
    venue: 'FIKO Filter Kafe',
    description: 'Taste different filter coffee blends and see how a proper decoction is made.',
    photo: 'corner',
  },
  {
    id: 's2',
    title: 'Live acoustic night',
    date: offset(16),
    time: '7:30 PM',
    venue: 'FIKO Café',
    description: 'An easy evening of live music, pizzas and good company.',
    photo: 'cafe',
  },
  {
    id: 's3',
    title: 'New Year family brunch',
    date: offset(28),
    time: '11:00 AM',
    venue: 'Party hall',
    description: 'Start the year together with a long-table brunch for the whole family.',
    photo: 'hall',
  },
  {
    id: 's4',
    title: 'South Indian breakfast morning',
    date: offset(-12),
    time: '8:00 AM',
    venue: 'FIKO Filter Kafe',
    description: 'Ghee podi idlis, crisp dosas and filter coffee to start the weekend.',
    photo: 'idli',
  },
  {
    id: 's5',
    title: 'Pizza & board games night',
    date: offset(-30),
    time: '7:00 PM',
    venue: 'FIKO Café',
    description: 'Fresh pizzas, board games and a full house.',
    photo: 'table',
  },
];
