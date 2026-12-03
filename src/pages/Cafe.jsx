import Venue from '../components/sections/Venue.jsx';
import { venues } from '../data/services.js';

export default function Cafe() {
  return <Venue venue={venues[1]} />;
}
