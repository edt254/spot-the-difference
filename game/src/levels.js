// The six pictures in the atelier, easiest first.
// Each difference knows where it hides (in 640x500 panel coordinates),
// how generous its tap radius is, and what to call it when found.

import { drawMarket, drawHarbor } from './scenes-market-harbor.js';
import { drawBookshop, drawReef } from './scenes-bookshop-reef.js';
import { drawObservatory, drawForest } from './scenes-observatory-forest.js';

export const LEVELS = [
  {
    id: 'market',
    name: 'Sunrise Market',
    kicker: 'Level 1 · Gentle warm-up',
    blurb: 'Two market mornings, seven quiet changes. Tap either picture where they disagree.',
    difficulty: 1,
    parSeconds: 90,
    draw: drawMarket,
    differences: [
      { id: 'sun-hat', x: 545, y: 68, r: 50, label: 'the sun lost its cap' },
      { id: 'sign', x: 322, y: 142, r: 52, label: 'the sign changed its mind' },
      { id: 'awning', x: 150, y: 198, r: 62, label: 'the fruit awning changed colour' },
      { id: 'balloons', x: 478, y: 112, r: 48, label: 'the yellow balloon escaped' },
      { id: 'apples', x: 112, y: 414, r: 48, label: 'the apples turned green' },
      { id: 'cat-bow', x: 348, y: 356, r: 46, label: 'the market cat lost its bow' },
      { id: 'sunflowers', x: 564, y: 356, r: 44, label: 'a sunflower went missing' },
    ],
  },
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    kicker: 'Level 2 · Golden hour',
    blurb: 'Boats are coming home and something on the dock is not as it was. Seven changes hide here.',
    difficulty: 2,
    parSeconds: 105,
    draw: drawHarbor,
    differences: [
      { id: 'lighthouse-band', x: 104, y: 208, r: 54, label: 'the lighthouse repainted its bands' },
      { id: 'sail-star', x: 352, y: 224, r: 48, label: 'the sail star became a crescent' },
      { id: 'gulls', x: 498, y: 76, r: 44, label: 'a gull flew off' },
      { id: 'boat-flag', x: 528, y: 252, r: 38, label: 'the fishing flag changed colour' },
      { id: 'buoy', x: 438, y: 402, r: 40, label: 'the buoy got a new coat of paint' },
      { id: 'crate-fish', x: 180, y: 404, r: 46, label: 'crabs moved into the fish crate' },
      { id: 'dock-lantern', x: 544, y: 344, r: 42, label: 'the dock lantern went dark' },
    ],
  },
  {
    id: 'bookshop',
    name: 'The Cozy Bookshop',
    kicker: 'Level 3 · Rainy evening',
    blurb: 'Rain on the window, a cat on the chair, and seven small edits to the evening.',
    difficulty: 2,
    parSeconds: 115,
    draw: drawBookshop,
    differences: [
      { id: 'book-row', x: 145, y: 208, r: 56, label: 'a book turned gold and leaned' },
      { id: 'window-moon', x: 352, y: 128, r: 46, label: 'the crescent moon filled in' },
      { id: 'clock', x: 512, y: 102, r: 46, label: 'the clock tells another time' },
      { id: 'lamp', x: 448, y: 300, r: 48, label: 'the lampshade changed colour' },
      { id: 'shop-cat', x: 342, y: 370, r: 48, label: 'the shop cat lost its bow' },
      { id: 'plant', x: 84, y: 366, r: 50, label: 'two plant flowers vanished' },
      { id: 'globe', x: 562, y: 388, r: 48, label: 'the globe ocean turned purple' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef Post Office',
    kicker: 'Level 4 · Underwater errands',
    blurb: 'The turtle is delivering post, the octopus is dressed for it, and seven things shifted.',
    difficulty: 3,
    parSeconds: 125,
    draw: drawReef,
    differences: [
      { id: 'fish-color', x: 182, y: 94, r: 44, label: 'one fish turned purple' },
      { id: 'turtle-spots', x: 332, y: 184, r: 52, label: 'the turtle lost its gold spot' },
      { id: 'jelly', x: 524, y: 134, r: 54, label: 'the jellyfish turned blue' },
      { id: 'octopus-hat', x: 150, y: 334, r: 48, label: 'the octopus lost its sailor hat' },
      { id: 'seahorse', x: 240, y: 314, r: 48, label: 'the seahorse stripes changed' },
      { id: 'chest', x: 462, y: 428, r: 58, label: 'the treasure chest slammed shut' },
      { id: 'starfish', x: 118, y: 466, r: 38, label: 'the starfish turned teal' },
    ],
  },
  {
    id: 'observatory',
    name: 'Observatory Hill',
    kicker: 'Level 5 · Star charts',
    blurb: 'A rocket, a ringed planet and an owl in a scarf. The night sky keeps seven secrets.',
    difficulty: 4,
    parSeconds: 140,
    draw: drawObservatory,
    differences: [
      { id: 'shooting-star', x: 140, y: 74, r: 50, label: 'the shooting star fizzled out' },
      { id: 'constellation', x: 344, y: 92, r: 44, label: 'a ladle star went missing' },
      { id: 'planet-ring', x: 512, y: 118, r: 60, label: 'the planet ring turned teal' },
      { id: 'rocket-fin', x: 150, y: 268, r: 56, label: 'the rocket fins changed colour' },
      { id: 'telescope', x: 392, y: 308, r: 52, label: 'the telescope got repainted' },
      { id: 'owl-scarf', x: 196, y: 414, r: 46, label: 'the owl took off its scarf' },
      { id: 'tent-flag', x: 542, y: 400, r: 44, label: 'the tent flag changed colour' },
    ],
  },
  {
    id: 'forest',
    name: 'Mushroom Forest Tea Party',
    kicker: 'Level 6 · The grand finale',
    blurb: 'Everyone is invited, the cake is ready, and the forest rearranged seven details.',
    difficulty: 5,
    parSeconds: 155,
    draw: drawForest,
    differences: [
      { id: 'mushroom-spots', x: 112, y: 308, r: 60, label: 'mushroom spots faded away' },
      { id: 'butterfly', x: 500, y: 168, r: 50, label: 'the butterfly turned orange' },
      { id: 'teapot', x: 332, y: 362, r: 48, label: 'the teapot changed colour' },
      { id: 'cake-cherries', x: 462, y: 360, r: 42, label: 'two cake cherries were eaten' },
      { id: 'fox-scarf', x: 212, y: 424, r: 48, label: 'the fox took off its scarf' },
      { id: 'lantern-lit', x: 556, y: 278, r: 44, label: 'a forest lantern went dark' },
      { id: 'snail', x: 548, y: 456, r: 42, label: 'the snail shell turned blue' },
    ],
  },
];

export const TOTAL_DIFFERENCES = LEVELS.reduce((sum, level) => sum + level.differences.length, 0);

export function levelById(id) {
  return LEVELS.find((level) => level.id === id) || LEVELS[0];
}
