// The asset factory's sprite sheets (../../gameassetfactory, delivered to
// assets/sprites/ and listed in its delivered.json): which of the game's
// pictures each one replaces, and how to read its description, a
// TexturePacker "JSON hash". They are the game's only pictures of what
// they draw (the few the factory never drew are in src/art/), so the
// renderer refuses to start without any of them. Pure: no DOM;
// main.js loads the files.

export const SPRITES_PATH = 'assets/sprites';
export const MANIFEST = 'delivered.json';

export const PLAYER_SPRITE = 'player';
// The checkpoint: a phone booth, dark until Blenke passes, then lit.
export const CHECKPOINT_SPRITE = 'checkpoint';
// The goal: a flagpole, its flag waving.
export const GOAL_SPRITE = 'goal';
// Delivered props, by the prop each one draws (PROPS in src/props.js),
// and the signpost Blenke reads.
export const PROP_SPRITES = { cone: 'cone', beer_crate: 'beerCrate', thermos: 'thermos', torch: 'torch', megaphone: 'megaphone' };
export const SIGN_SPRITE = 'sign';
// Delivered tiles, by the level character each one draws.
export const TILE_SPRITES = {
  ground_grass: '#',
  brick: 'B',
  concrete: 'Z',
  asphalt: 'A',
  tape: '=',
  pipe: 'O',
  balcony: '-',
  plank: '_',
  water: '~',
  slime: '%',
  syringes: '^',
  puddle: ',',
  crate: '?',
  crate_open: '!',
  gate: '|',
  room: ';',
  wood: 'W',
  red_wood: 'Ä',
  green_wood: 'Ö',
  blue_wood: 'Å',
  brown_wood: 'ä',
  plaster: 'ö',
  sheet_metal: 'å',
  glass: 'g',
  plattan: '*',
  cobbles: '+',
  metro_tiles: 'J',
};
// Delivered night tiles, by the level character each one draws in a
// night level (`night: true`); each is its day tile's sheet by night.
// A night level uses only tiles that have one (a test holds it so).
export const NIGHT_TILE_SPRITES = Object.fromEntries([
  'ground_grass', 'brick', 'concrete', 'asphalt', 'plaster', 'sheet_metal', 'wood', 'glass', 'balcony',
  'plank', 'water', 'puddle', 'crate', 'crate_open', 'gate', 'room', 'plattan', 'cobbles', 'metro_tiles',
  'syringes', 'blue_wood', 'pipe',
].map((sprite) => [`night_${sprite}`, TILE_SPRITES[sprite]]));
// Delivered pieces laid side by side or stacked: a moving platform's
// tile-wide piece and a leaking pipe's tile-high stream.
export const PLATFORM_SPRITE = 'platform';
export const LEAK_SPRITE = 'leak';
// The escalator's pieces, by the part each one draws, rising to the right
// (the game mirrors them): a step moving along the slope, and each tile's
// handrail and side panel.
export const ESCALATOR_SPRITES = { escalator_step: 'step', escalator_side: 'side' };
// Delivered enemies, by the type (ENEMIES in src/enemies.js) and colour
// variant each one draws: the party people's three are a sheet each.
export const ENEMY_SPRITES = {
  stoner: { type: 'stoner', variant: 0 },
  dealer: { type: 'dealer', variant: 0 },
  party_person_1: { type: 'partyPerson', variant: 0 },
  party_person_2: { type: 'partyPerson', variant: 1 },
  party_person_3: { type: 'partyPerson', variant: 2 },
  bureaucrat: { type: 'bureaucrat', variant: 0 },
  technician: { type: 'technician', variant: 0 },
  ideologue: { type: 'ideologue', variant: 0 },
  prosecutor: { type: 'prosecutor', variant: 0 },
  teetotaller: { type: 'teetotaller', variant: 0 },
  drug_war_general: { type: 'drugWarGeneral', variant: 0 },
  judge: { type: 'judge', variant: 0 },
  social_secretary: { type: 'socialSecretary', variant: 0 },
  councillor: { type: 'councillor', variant: 0 },
  warden: { type: 'warden', variant: 0 },
  radiation_inspector: { type: 'radiationInspector', variant: 0 },
  minister: { type: 'minister', variant: 0 },
  hippie: { type: 'hippie', variant: 0 },
  headbanger: { type: 'headbanger', variant: 0 },
  punk: { type: 'punk', variant: 0 },
  synth: { type: 'synth', variant: 0 },
  breakdancer: { type: 'breakdancer', variant: 0 },
  raver: { type: 'raver', variant: 0 },
  goth: { type: 'goth', variant: 0 },
  raggare: { type: 'raggare', variant: 0 },
  progg_activist: { type: 'proggActivist', variant: 0 },
  skater: { type: 'skater', variant: 0 },
  ticket_inspector: { type: 'ticketInspector', variant: 0 },
  tagger: { type: 'tagger', variant: 0 },
  brat: { type: 'brat', variant: 0 },
  bouncer: { type: 'bouncer', variant: 0 },
  inspector_chief: { type: 'inspectorChief', variant: 0 },
  social_commissioner: { type: 'socialCommissioner', variant: 0 },
  club_king: { type: 'clubKing', variant: 0 },
  rave_chief: { type: 'raveChief', variant: 0 },
  customs_chief: { type: 'customsChief', variant: 0 },
  licensing_inspector: { type: 'licensingInspector', variant: 0 },
  guard_chief: { type: 'guardChief', variant: 0 },
  police_doctor: { type: 'policeDoctor', variant: 0 },
};
// What two subcultures have about them besides themselves, by the picture
// each draws: the notes rising from the hippie's guitar, placed by their
// foot, and the skater's board rolling on without him, by its top left.
export const ENEMY_EXTRA_SPRITES = { music_note: 'musicNote', skateboard: 'skateboard' };
// Delivered projectiles, by the type each one draws (PROJECTILES in
// src/projectiles.js).
export const PROJECTILE_SPRITES = { paper: 'paper', tube: 'tube', binder: 'binder', brief: 'brief', shout: 'shout', wave: 'wave', glow_stick: 'glowStick', paint: 'paint', cork: 'cork' };
// Delivered collectibles and power-ups, by the item each one draws (ITEMS
// in src/items.js); the HUD's icons for samples, possession and the
// power-up at work are the same pictures.
export const ITEM_SPRITES = {
  sample_cup: 'sampleCup',
  sample_jar: 'sampleJar',
  sample_canister: 'sampleCanister',
  possession: 'possession',
  bag: 'bag',
  empty_can: 'emptyCan',
  spoon: 'spoon',
  test_tube: 'testTube',
  coffee: 'coffee',
  paperwork: 'paperwork',
  directive: 'directive',
  money: 'money',
  police_coffee: 'policeCoffee',
  paperwork_shield: 'paperworkShield',
  mandatory_testing: 'mandatoryTesting',
  budget_increase: 'budgetIncrease',
  super_bladder: 'superBladder',
  helicopter: 'helicopter',
  herbal_tea: 'herbalTea',
  cassette: 'cassette',
  fanzine: 'fanzine',
  floppy: 'floppy',
  mixtape: 'mixtape',
  water_bottle: 'waterBottle',
  candle: 'candle',
  leaflet: 'leaflet',
  spray_can: 'sprayCan',
};
// Delivered HUD icons: each sheet's frames, by the icon each one draws
// (ICON_SIZES in src/hud.js), placed by their top left.
export const HUD_SPRITES = {
  lives: { lives: 'lives' },
  health: { full: 'health', lost: 'healthLost' },
};
// Items drawn as a HUD icon, by the item: { sprite, frame } of HUD_SPRITES.
// An extra life is Blenke's head, as the HUD counts lives, and a heart the
// HUD's full heart; in the world they stand on the middle of their bottom
// row, as every item does.
export const ITEM_HUD_LOOKS = {
  extraLife: { sprite: 'lives', frame: 'lives' },
  heart: { sprite: 'health', frame: 'full' },
};
// Delivered power-up effects, drawn round Blenke while a power-up works,
// by the effect each one draws; the swollen sample bag is `sample_bag`,
// since `bag` is the carrier-bag item.
export const EFFECT_SPRITES = { rotor: 'rotor', steam: 'steam', shield: 'shield', note: 'note', sample_bag: 'bag', sparkle: 'sparkle' };
// Delivered citizens, by the type each one draws (CITIZENS in
// src/citizens.js).
export const CITIZEN_SPRITES = {
  pensioner: 'pensioner',
  junior: 'junior',
  jordbro_child: 'jordbroChild',
  bremer_pupil: 'bremerPupil',
  skogas_youth: 'skogasYouth',
  larp_wizard: 'larpWizard',
  larp_elf: 'larpElf',
  larp_orc: 'larpOrc',
  larp_thief: 'larpThief',
  larp_warrior: 'larpWarrior',
  ribby_pupil: 'ribbyPupil',
  witness: 'witness',
  mulle_child: 'mulleChild',
  paus_customer: 'pausCustomer',
  mormon_elder: 'mormonElder',
  mormon_sister: 'mormonSister',
  night_walker: 'nightWalker',
  chess_player: 'chessPlayer',
  clubber: 'clubber',
  dancer: 'dancer',
  tourist: 'tourist',
  night_bus_rider: 'nightBusRider',
  busker: 'busker',
  detainee: 'detainee',
  singer_navy: 'singerNavy',
  singer_red: 'singerRed',
  singer_turquoise: 'singerTurquoise',
  // The animals to test, one in each level.
  hedgehog: 'hedgehog',
  hen: 'hen',
  hare: 'hare',
  dog: 'dog',
  duck: 'duck',
  fox: 'fox',
  squirrel: 'squirrel',
  cat: 'cat',
  gull: 'gull',
  pigeon: 'pigeon',
  poodle: 'poodle',
  heron: 'heron',
  sniffer: 'sniffer',
  mouse: 'mouse',
  crow: 'crow',
  swan: 'swan',
  rat: 'rat',
};
// The police station past the goal: its house and the filling pump, by
// the part each one draws; the game draws the gauge's needle and the hose
// itself (src/art/station.js).
export const STATION_SPRITES = { station_house: 'house', pump: 'pump' };
// Delivered scenery, by the piece each one draws (SCENERY in
// src/scenery.js), or by the piece each of its frames draws (the
// election hut, the parties' or the referendum's).
export const SCENERY_SPRITES = {
  bus_stop: 'busStop',
  police_car: 'policeCar',
  swings: 'swings',
  slide: 'slide',
  bench: 'bench',
  street_lamp: 'streetLamp',
  bin_shed: 'binShed',
  parking_sign: 'parkingSign',
  kiosk: 'kiosk',
  carpet_rack: 'carpetRack',
  mailbox: 'mailbox',
  bike_rack: 'bikeRack',
  moped: 'moped',
  volvo: 'volvo',
  election_hut: { parties: 'electionHut', referendum: 'referendumHut' },
  milk_stand: 'milkStand',
  flagpole: 'flagpole',
  trolley: 'trolley',
  runestone: 'runestone',
  football_goal: 'footballGoal',
  club_banner: 'clubBanner',
  fornborg_sign: 'fornborgSign',
  velvet_rope: 'velvetRope',
  police_van: 'policeVan',
  hotdog_stand: 'hotdogStand',
  taxi: 'taxi',
  night_bus: 'nightBus',
  metro_sign: 'metroSign',
  graffiti: { tags_1: 'graffitiTags', tags_2: 'graffitiThrowup', piece: 'graffitiPiece' },
};
// A railway station's name board, blank: the game writes each level's
// station name on it (stationSign in src/art/board.js).
export const STATION_SIGN_SPRITE = 'station_sign';
// A club's neon sign, blank: the game writes the club's name on it.
export const NEON_SIGN_SPRITE = 'neon_sign';

// The pieces a scenery sheet draws.
export function sceneryPieces(sprite) {
  const pieces = SCENERY_SPRITES[sprite];
  if (!pieces) return [];
  return typeof pieces === 'string' ? [pieces] : Object.values(pieces);
}
// The landmark far off on the horizon, behind the flats (HORIZON in
// src/art/backgrounds.js).
export const HORIZON_SPRITE = 'horizon';
// Delivered backdrop layers, each named after the layer it draws
// (BACKGROUND_LAYERS in src/art/backgrounds.js).
export const BACKGROUND_SPRITES = ['sky', 'clouds', 'hanveden', 'flats', 'fields', 'gardens', 'night_sky', 'dawn_sky', 'skyline', 'city_blocks', 'street', 'low_flats'];
// The title screen's logo, placed by its top left (LOGO_SIZE in
// src/screens.js).
export const LOGO_SPRITE = 'logo';

// The sheets a manifest lists, one per sprite, each with its picture and
// its description: [{ sprite, category, image, description }], paths
// relative to SPRITES_PATH. A sprite missing either file is refused.
export function deliveredSheets(manifest) {
  const sheets = new Map();
  for (const { sprite, path } of manifest.files) {
    const sheet = sheets.get(sprite) ?? { sprite, category: path.split('/')[0], image: null, description: null };
    if (path.endsWith('.png')) sheet.image = path;
    else if (path.endsWith('.json')) sheet.description = path;
    sheets.set(sprite, sheet);
  }
  for (const sheet of sheets.values()) {
    if (!sheet.image || !sheet.description) throw new Error(`Sprite '${sheet.sprite}' is delivered without its picture or description`);
  }
  return [...sheets.values()];
}

// Each frame's rectangle on the sheet and its origin (the point it is
// placed by, from its top left corner), in pixels:
// { name: { x, y, w, h, originX, originY } }.
export function sheetFrames(description) {
  return Object.fromEntries(
    Object.entries(description.frames).map(([name, { frame, origin }]) => [
      name,
      { x: frame.x, y: frame.y, w: frame.w, h: frame.h, originX: origin.x, originY: origin.y },
    ]),
  );
}

function framesStarting(description, prefix) {
  return Object.keys(description.frames).filter((name) => name.startsWith(`${prefix}_`));
}

// A tile sheet as the renderer uses a tile: the frame names for its top
// and for its fill, and fps when they are frames to play rather than
// variants by place. A sheet with only a top look ("one look, top and
// fill") uses it under solid tiles too.
export function tileLook(description, solid) {
  const animations = description.animations ?? {};
  const top = animations.top ?? framesStarting(description, 'top');
  const ownFill = animations.fill ?? framesStarting(description, 'fill');
  if (top.length === 0) throw new Error(`Tile sheet '${description.meta.sprite}' has no top frames`);
  const fill = ownFill.length > 0 ? ownFill : solid ? top : undefined;
  const fps = description.meta.playback?.top?.fps;
  return fps ? { top, fill, fps } : { top, fill };
}

// A backdrop sheet's one frame, named after its layer.
export function backgroundFrame(description) {
  const frame = sheetFrames(description)[description.meta.sprite];
  if (!frame) throw new Error(`Background sheet '${description.meta.sprite}' has no frame named after it`);
  return frame;
}

// A character sheet's animations (name to frame names, in playing order)
// and their playback ({ fps, loop }), as animation.js plays them.
export function characterLook(description) {
  return { animations: description.animations, playback: description.meta.playback };
}

// An enemy's sheet as the renderer uses it: the frames it plays as it
// moves, the one it shows throwing or shouting (null if it does neither)
// and the one it shows defeated.
export function enemyLook(description) {
  const { move, act, defeated } = description.animations ?? {};
  if (!move?.length || !defeated?.length) throw new Error(`Enemy sheet '${description.meta.sprite}' needs a move and a defeated animation`);
  return { move, act: act?.[0] ?? null, defeated: defeated[0] };
}

// A projectile's sheet as the renderer uses it: the frames it plays as it
// flies, at fps.
export function projectileLook(description) {
  return playedAnimation(description, 'fly', 'Projectile');
}

// One animation's frames and the rate they are played at, refused if
// either is missing; kind names the sheet in the error.
function playedAnimation(description, animation, kind) {
  const frames = description.animations?.[animation];
  if (!frames?.length) throw new Error(`${kind} sheet '${description.meta.sprite}' needs a ${animation} animation`);
  const fps = description.meta.playback?.[animation]?.fps;
  if (!(fps > 0)) throw new Error(`${kind} sheet '${description.meta.sprite}' has no playback for ${animation}`);
  return { frames, fps };
}

// A sheet with one look (a piece of scenery, the horizon's landmark): the
// frame the renderer cuts.
export function onlyFrame(description) {
  const names = Object.keys(description.frames);
  if (names.length !== 1) throw new Error(`Sheet '${description.meta.sprite}' needs one frame, has ${names.length}`);
  return names[0];
}

// The checkpoint's sheet as the renderer uses it: the frame it shows
// unlit, and the frames it plays lit, at fps.
export function checkpointLook(description) {
  const { unlit, lit } = description.animations ?? {};
  if (!unlit?.length || !lit?.length) throw new Error(`Checkpoint sheet '${description.meta.sprite}' needs an unlit and a lit animation`);
  const fps = description.meta.playback?.lit?.fps;
  if (!(fps > 0)) throw new Error(`Checkpoint sheet '${description.meta.sprite}' has no playback for lit`);
  return { unlit: unlit[0], lit, fps };
}

// The goal's sheet as the renderer uses it: the frames its flag waves
// through, at fps.
export function goalLook(description) {
  return playedAnimation(description, 'wave', 'Goal');
}

// A citizen's sheet as the renderer uses it: standing, and waving while
// it pleads, each with its frames and fps.
export function citizenLook(description) {
  return { stand: playedAnimation(description, 'stand', 'Citizen'), wave: playedAnimation(description, 'wave', 'Citizen') };
}

// A sheet's one animation's frames at its fps, or its one frame, still;
// kind names the sheet in the error.
function oneLook(description, kind) {
  const animations = Object.keys(description.animations ?? {});
  if (animations.length > 1) throw new Error(`${kind} sheet '${description.meta.sprite}' has more than one animation`);
  if (animations.length === 1) return playedAnimation(description, animations[0], kind);
  return { frames: [onlyFrame(description)], fps: 1 };
}

// An effect's sheet as the renderer uses it: its one animation's frames
// at its fps, or a still effect's one frame.
export function effectLook(description) {
  return oneLook(description, 'Effect');
}

// A scenery sheet as the renderer uses it for one of its pieces: the
// frames played at fps. A sheet of one piece shows its one frame or plays
// its one animation (the flagpole's pennant); a sheet of several gives
// each piece the frame SCENERY_SPRITES names for it.
export function sceneryLook(description, type) {
  const { sprite } = description.meta;
  const pieces = SCENERY_SPRITES[sprite];
  if (!sceneryPieces(sprite).includes(type)) throw new Error(`Scenery sheet '${sprite}' does not draw ${type}`);
  if (typeof pieces === 'string') return oneLook(description, 'Scenery');
  const frame = Object.keys(pieces).find((name) => pieces[name] === type);
  if (!description.frames[frame]) throw new Error(`Scenery sheet '${sprite}' has no frame ${frame}`);
  return { frames: [frame], fps: 1 };
}

// The leak's sheet as the renderer uses it: the frames its stream runs
// through, at fps, every stacked piece showing the same one.
export function leakLook(description) {
  return playedAnimation(description, 'run', 'Leak');
}
