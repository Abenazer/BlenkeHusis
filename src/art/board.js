// A railway station's name board with its station's name on it, and a
// club's neon sign with its name: the asset factory delivers both blank,
// and the game letters each one. Pure: no DOM.
import { SCENERY } from '../scenery.js';
import { createImage, opaqueBox, stamp } from '../pixels.js';
import { ABOVE, CAP_HEIGHT, textImage } from './font.js';

// The widest name that fits the board.
export const BOARD_TEXT_WIDTH = SCENERY.stationSign.width - 8;

// A station's name on the blank board (the factory's leaves a pixel's
// margin round it): centred across the board, two rows below its top
// edge.
export function stationSign(name, blank) {
  const image = stamp(createImage(blank.width, blank.height), blank, 0, 0);
  if (!name) return image;
  const text = textImage(name, 'white');
  if (text.width > BOARD_TEXT_WIDTH) throw new Error(`The station name '${name}' doesn't fit its board`);
  const { left, top, right } = opaqueBox(blank);
  stamp(image, text, left + Math.floor((right - left - text.width) / 2), top + 2);
  return image;
}

// The dark field inside the neon sign's tube, on its frame (the factory's
// delivery leaves it blank for the name).
export const NEON_FIELD = { x: 6, y: 6, width: 54, height: 10 };

// A club's name lit on the blank neon sign: pink tubes with a deeper glow
// under them, centred in the field.
export function neonSign(name, blank) {
  const image = stamp(createImage(blank.width, blank.height), blank, 0, 0);
  if (!name) return image;
  const text = textImage(name, 'purple_4', 'purple_3');
  if (text.width > NEON_FIELD.width) throw new Error(`The neon sign's name '${name}' doesn't fit its sign`);
  const capsTop = NEON_FIELD.y + Math.floor((NEON_FIELD.height - CAP_HEIGHT) / 2);
  stamp(image, text, NEON_FIELD.x + Math.floor((NEON_FIELD.width - text.width) / 2), capsTop - ABOVE);
  return image;
}
