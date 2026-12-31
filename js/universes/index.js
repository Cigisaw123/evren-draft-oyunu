import { harryPotterUniverse } from './harry-potter.js';
import { lotrUniverse } from './lotr.js';
import { gotUniverse } from './got.js';
import { marvelUniverse } from './marvel.js';
import { dcUniverse } from './dc.js';
import { animeUniverse } from './anime.js';
import { hollywoodUniverse } from './hollywood.js';
import { yesilcamUniverse } from './yesilcam.js';
import { oyunlarUniverse } from './oyunlar.js';
import { yemeklerUniverse } from './yemekler.js';
import { tatlilarUniverse } from './tatlilar.js';
import { iceceklerUniverse } from './icecekler.js';
import { kahvaltiliklarUniverse } from './kahvaltiliklar.js';
import { meyveSebzeUniverse } from './meyve-sebze.js';
import { tatilUniverse } from './tatil-yerleri.js';
import { hayvanlarUniverse } from './hayvanlar.js';
import { arabalarUniverse } from './arabalar.js';
import { yerliSarkilarUniverse } from './yerli-sarkilar.js';
import { yabanciSarkilarUniverse } from './yabanci-sarkilar.js';
import { sarkicilarUniverse } from './sarkicilar.js';
import { sanatcilarUniverse } from './sanatcilar.js';
import { nbaUniverse } from './nba.js';
import { futbolUniverse } from './futbol.js';
import { superLigUniverse } from './super-lig.js';
import { mitolojiUniverse } from './mitoloji.js';
import { tarihiLiderlerUniverse } from './tarihi-liderler.js';
import { yabanciDizilerUniverse } from './yabanci-diziler.js';
import { turkDizileriUniverse } from './turk-dizileri.js';
import { cizgiFilmlerUniverse } from './cizgi-filmler.js';
import { formula1Universe } from './formula1.js';
import { bilimInsanlariUniverse } from './bilim-insanlari.js';
import { ulkelerUniverse } from './ulkeler.js';
import { evcilHayvanlarUniverse } from './evcil-hayvanlar.js';
import { komedyenlerUniverse } from './komedyenler.js';
import { bigBangTheoryUniverse } from './big-bang-theory.js';
import { chuckUniverse } from './chuck.js';
import { doctorWhoUniverse } from './doctor-who.js';

export const UNIVERSES = [
  harryPotterUniverse,
  lotrUniverse,
  gotUniverse,
  marvelUniverse,
  dcUniverse,
  animeUniverse,
  hollywoodUniverse,
  yesilcamUniverse,
  oyunlarUniverse,
  yemeklerUniverse,
  tatlilarUniverse,
  iceceklerUniverse,
  kahvaltiliklarUniverse,
  meyveSebzeUniverse,
  tatilUniverse,
  hayvanlarUniverse,
  arabalarUniverse,
  yerliSarkilarUniverse,
  yabanciSarkilarUniverse,
  sarkicilarUniverse,
  sanatcilarUniverse,
  nbaUniverse,
  futbolUniverse,
  superLigUniverse,
  mitolojiUniverse,
  tarihiLiderlerUniverse,
  yabanciDizilerUniverse,
  turkDizileriUniverse,
  cizgiFilmlerUniverse,
  formula1Universe,
  bilimInsanlariUniverse,
  ulkelerUniverse,
  evcilHayvanlarUniverse,
  komedyenlerUniverse,
  bigBangTheoryUniverse,
  chuckUniverse,
  doctorWhoUniverse,
];

export function getUniverseById(id) {
  return UNIVERSES.find((u) => u.id === id) || UNIVERSES[0];
}
