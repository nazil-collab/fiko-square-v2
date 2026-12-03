import Venue from '../components/sections/Venue.jsx';
import { venues } from '../data/services.js';

export default function FilterKafe() {
  return <Venue venue={venues[0]} />;
}
