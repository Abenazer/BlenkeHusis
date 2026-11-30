// Big arcade lettering, in the logo's look (the asset factory's sheet):
// the game over's heading, a world card's number and the high scores' tag
// letters, made from the game's own font blown up, with bands of colour
// down each letter, a dark outline and a drop shadow, the way arcade
// titles were; drawn in code, as their text varies. Pure: no DOM.
import { colour } from '../palette.js';
import { createImage, getPixel, setPixel, stamp } from '../pixels.js';
import { TAG_LETTERS } from '../highscores.js';
import { ABOVE, CAP_HEIGHT, textImage } from './font.js';

const OUTLINE = 'ink';
const SHADOW = 'blue_2';
const SHADOW_OFFSET = 2;
// Room around the letters for the outline, and below and right for the
// shadow.
const BORDER = 1;

function rowsWithPixels(image) {
  const rows = [];
  for (let y = 0; y < image.height; y++) {
    for (let x = 0; x < image.width; x++) {
      if (getPixel(image, x, y) !== null) {
        rows.push(y);
        break;
      }
    }
  }
  return rows;
}

// One line of text: each pixel of it becomes a scale × scale block,
// coloured by the band of the capitals' row it comes from (dots above
// Å, Ä and Ö take the top band, descenders the bottom one). The picture
// is as high as the text reaches, plus the outline and shadow.
export function bigText(text, scale, bands) {
  if (bands.length !== CAP_HEIGHT) throw new Error(`Big text needs a band for each of the ${CAP_HEIGHT} rows of the capitals`);
  const mask = textImage(text, 'white');
  const rows = rowsWithPixels(mask);
  const first = rows[0];
  const last = rows[rows.length - 1];
  const room = 2 * BORDER + SHADOW_OFFSET;
  const image = createImage(mask.width * scale + room, (last - first + 1) * scale + room);
  for (let row = first; row <= last; row++) {
    const band = colour(bands[Math.min(Math.max(row - ABOVE, 0), CAP_HEIGHT - 1)]);
    for (let col = 0; col < mask.width; col++) {
      if (getPixel(mask, col, row) === null) continue;
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) {
          setPixel(image, BORDER + col * scale + dx, BORDER + (row - first) * scale + dy, band);
        }
      }
    }
  }
  return outlined(image);
}

// Every empty pixel next to a letter becomes the outline; the outlined
// letters, moved down and right, become the shadow behind them.
function outlined(image) {
  const { width, height } = image;
  const shape = createImage(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let near = false;
      for (let dy = -BORDER; dy <= BORDER && !near; dy++) {
        for (let dx = -BORDER; dx <= BORDER && !near; dx++) near = getPixel(image, x + dx, y + dy) !== null;
      }
      if (near) setPixel(shape, x, y, getPixel(image, x, y) ?? colour(OUTLINE));
    }
  }
  const result = createImage(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (getPixel(shape, x, y) !== null) setPixel(result, x + SHADOW_OFFSET, y + SHADOW_OFFSET, colour(SHADOW));
    }
  }
  return stamp(result, shape, 0, 0);
}

export const GAME_OVER_SCALE = 3;
export const GAME_OVER_HEADING = bigText('SPELET ÄR SLUT', GAME_OVER_SCALE, ['red_4', 'red_4', 'red_3', 'red_3', 'red_3', 'red_2', 'red_2']);

// A world's card heads with its number in the logo's top line's colours.
const WORLD_BANDS = ['hivis_4', 'hivis_4', 'hivis_3', 'hivis_3', 'hivis_3', 'hivis_2', 'hivis_2'];
const worldHeadings = new Map();
export function worldHeading(number) {
  if (!worldHeadings.has(number)) worldHeadings.set(number, bigText(`VÄRLD ${number}`, GAME_OVER_SCALE, WORLD_BANDS));
  return worldHeadings.get(number);
}

// The tag being signed, a letter at a time: the slot being set lit like
// the logo's top line, the others like its bottom one.
export const TAG_SCALE = 3;
const TAG_BANDS = {
  lit: ['hivis_4', 'hivis_4', 'hivis_3', 'hivis_3', 'hivis_3', 'hivis_2', 'hivis_2'],
  unlit: ['urine_4', 'urine_4', 'urine_3', 'urine_3', 'urine_3', 'urine_2', 'urine_2'],
};
export const TAG_LETTER_ART = Object.fromEntries(Object.entries(TAG_BANDS).map(([look, bands]) => [
  look,
  Object.fromEntries(TAG_LETTERS.map((letter) => [letter, bigText(letter, TAG_SCALE, bands)])),
]));
