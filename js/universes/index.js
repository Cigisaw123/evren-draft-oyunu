import { harryPotterUniverse } from './harry-potter.js';
import { lotrUniverse } from './lotr.js';
import { gotUniverse } from './got.js';
import { marvelUniverse } from './marvel.js';
import { dcUniverse } from './dc.js';
import { animeUniverse } from './anime.js';
import { yemeklerUniverse } from './yemekler.js';
import { tatlilarUniverse } from './tatlilar.js';
import { iceceklerUniverse } from './icecekler.js';
import { kahvaltiliklarUniverse } from './kahvaltiliklar.js';
import { hayvanlarUniverse } from './hayvanlar.js';
import { arabalarUniverse } from './arabalar.js';
import { futbolUniverse } from './futbol.js';
import { mitolojiUniverse } from './mitoloji.js';

export const UNIVERSES = [
  harryPotterUniverse,
  lotrUniverse,
  gotUniverse,
  marvelUniverse,
  dcUniverse,
  animeUniverse,
  yemeklerUniverse,
  tatlilarUniverse,
  iceceklerUniverse,
  kahvaltiliklarUniverse,
  hayvanlarUniverse,
  arabalarUniverse,
  futbolUniverse,
  mitolojiUniverse,
];

export function getUniverseById(id) {
  return UNIVERSES.find((u) => u.id === id) || UNIVERSES[0];
}
