# Changelog

All notable changes to this project are documented here. The format is based
on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Nattstan, still being built, has its third level: Stureplan at two in the morning, 1997. Over Svampen's concrete roof, past the queue of clubbers waiting to be tested, over the bouncer at the velvet rope and through the club's dark dance floor and its lounge, where a VIP room is hidden in which nobody is tested; through the side streets' dark alley and up Birger Jarlsgatan to the club king, who pops champagne corks behind his own rope. A poodle to test, and a house song with a piano riff.
- Nattstan has its fourth and last level: Finnboda varv at half past four in the morning, the sky paling to dawn. Across the dock basin on the cranes' hooks and up a crane to its jib, down the old slipway over a rusting hull, through the dark hall where the rave goes on (dancers to test, and the spotters' room hidden behind the gallery) and the raid outside, to the rave commission's own chief. A heron on the quay, and an acid techno song with a long build.
- Nattstan grows to eight levels, played through the night's hours; the first of the four new ones is Gamla stan at eleven in the evening, now its BANA 1: up the church's tower on Riddarholmen, over the canal, along Västerlånggatan's lost tourists to test, up to Stortorget, through the dark lanes behind Tyska kyrkan and down the steps of Mårten Trotzigs gränd to a cellar vault hidden on Österlånggatan, and on Skeppsbron the head of customs with her rubber glove. A swan to test, and a trad jazz shuffle from the cellar clubs.
- Nattstan's new BANA 3 is Medborgarplatsen and Götgatan at half past twelve: up Götgatsbacken past the bars' queues, through a rock bar or over its roof, across the square and its night bus queue to test, through Söderhallarna's unlit hall (its cold room hidden) or over its roof, through Björns trädgård in the dark, and before Medborgarhuset the city's licensing inspector who shuts the bars. A crow to test, and a Britpop song for closing time.
- Nattstan's new BANA 4 is Tunnelbanan at one in the morning, the last train north: down the escalator at Medborgarplatsen, along the platform past buskers to test and the live track, through the unlit tunnel riding the last train over the rails, out at Slussen and over the bridge across Söderström and a train parked on it, through Gamla stan's station, and down into T-Centralen's lower hall, where the head of the metro's guards waits. A mouse to test, and a jungle track.
- Nattstan's new BANA 7 is Polishuset at Kronoberg at three in the morning, where the young from the raves were brought for their tests: down from Kronobergsparken, in at the front desk, along two floors of corridors with the evidence room hidden at the end of one, through the waiting room of the brought-in to test, up the lift to the remand prison's exercise yards on the roof, and down to the courtyard and the police doctor. The police's own sniffer dog to test, and a trip-hop song. Nattstan now has eight levels, and Finnboda varv is BANA 8.
- Finishing Nattstan brings up the rave commission's own year's report for 1997, which closes by making the unit permanent, and its levels end with a 1990s police van parked past the filling station.
- Nattstan's streets have more of the night city: neon signs over Stureplan's club, Gamla stan's jazz cellar and Götgatan's rock bar, a taxi in Birger Jarlsgatan's queue, a night bus at Medborgarplatsen, hot dog stands, the tunnelbana's signs at its stations, and a tagger's work on the platform at Slussen.

### Changed

- All of Nattstan is drawn by the asset factory now: the city's sky, skyline and stone houses and the dawn over Finnboda varv, every tile by night, Plattan's triangles, the cobbles and the tunnelbana's tiles, the escalators, the velvet rope and the police van, and every enemy, boss and citizen there.
- The animals to test in every level, the singing brothers in Västerhaninge and the small town's low houses behind it are drawn by the asset factory now, and so is the title screen's logo, its letters bevelled.

### Fixed

- A fine bigger than Blenke's score pops up as the points it actually took, not the whole fine, and with no points to take pops nothing up; SL's chief inspector now quotes the 2500 kronor his fine comes to.
- A world opened that this version of the game doesn't have (Nattstan, while it is still being built) is no longer forgotten in the save when this version saves; its high scores were kept already.

### Development

- Asset factory batches 23–32 and three more night tiles delivered and wired up: night tiles by their own sheets (`NIGHT_TILE_SPRITES`, a test holds every night level to tiles that have one), the escalator, the neon sign lettered by its cast entry's `text` (kept in the editor's cast), the city's new scenery in the editor's palette, the logo laid out by `LOGO_SIZE`; every code-drawn stand-in, `NIGHT_COLOURS` and `src/art/drawn.js` deleted. `TODO.md` has no open art orders.
- `TODO.md` orders the title screen's logo from the asset factory (batch 32) and records batches 23–27 as approved for delivery.
- `AGENTS.md` keeps only what the code can't say: the file tour and the feature summary are gone, the level rules moved to `.claude/rules/levels.md` (loaded only for level work), and its test rule is the owner's: the related tests, the whole suite at a release.
- Finnboda varv's dancers, heron, rave commission's chief and dawn sky, and world 2's police van, are drawn in code until the asset factory delivers them; each world names its year's report's heading and closing line and its finish's police vehicle.
- Stureplan's clubbers, poodle, club king and velvet rope are drawn in code until the asset factory delivers them; scenery can now be drawn in code as characters can, and the tests leave it out of the deliveries until delivered. The drum kit has a kick and clap together.
- `TODO.md` orders batches 23–31 from the asset factory: world 2's art checked against what the game draws in code (every night tile its levels use, the paint's size), the small town's low houses and the animals to test.
- `TODO.md` names Finnboda varv where it still said Frihamnen, describes world 2's code-drawn bosses and citizens for the factory's order, and says portion 11 waits for a play-through.
- Förorten is settled as a try-out level; the plans for "Landet" and a suburb without its red cottages are dropped from `TODO.md`.
- `docker-compose.server.yml` pins 0.7.3, which the server runs, where it still said 0.4.0; the release commit now moves its tag (and `docs/deployment.md`'s copy), and a test holds them to the version.
- Kronoberg's brought-in raver, sniffer dog and police doctor are drawn in code until the asset factory delivers them, and ordered from it in `TODO.md`.
- Tunnelbanan's busker, mouse and guards' chief are drawn in code until the asset factory delivers them, and ordered from it in `TODO.md`.
- Medborgarplatsen's night bus queue, crow and licensing inspector are drawn in code until the asset factory delivers them, and ordered from it in `TODO.md`.
- Gamla stan's tourists, swan and head of customs are drawn in code until the asset factory delivers them, and ordered from it in `TODO.md`; `TODO.md` and `docs/spec.md` plan world 2's four new levels.
- The diff-scoped code-review audit since the last one is in `docs/code-review-2026-11-24-findings.md`: two low-severity bugs, the fine's popup and the worlds opened kept on save, both fixed since with tests; `scoresWorlds` in `src/game.js` is now `openWorlds`, the known worlds open, which the world choice uses too.
- The README lists all eight levels' ids, the characters' try-out level and world 2's; AGENTS.md names the title and pause menus as they are (with Ljud, nothing greyed out); the spec no longer says only Sergels torg is built.

## [0.7.3] - 2026-11-19

### Added

- Every level has an animal to test, a different one in each: a hedgehog in Tungelsta's gardens, a hen on Krigslida farm, a hare by Håga in Västerhaninge, a mongrel by Jordbro's slab block, a mallard at Övre Rudan in Handen, a fox by Lännafortet in Skogås, a squirrel in the woods by Trångsund and a villa cat in Södertörns villastad. Each makes its noise as Blenke comes and wags, flaps or sniffs; the act key takes its urine sample, which goes into the tank like any other. Birds pass no urine of their own, which stops nobody.

### Changed

- The three brothers outside the Mormons' temple in Västerhaninge sing new lines, about the sniffer dog, the stare and the sample, and answer the test in kind.

### Development

- The animals are drawn in code (`src/art/animals.js`) until the asset factory delivers them; a test holds every level to one animal of its own; the level editor has them under Djur. World 2, still a preview, has a gull at Slussen and a pigeon on Plattan, and Förorten a rat by its canal.

## [0.7.2] - 2026-11-18

### Added

- The game starts with the world's card: VÄRLD 1, SÖDERTÖRN, over Tungelsta's backdrop.
- Three brothers stand singing outside the Mormons' temple in Västerhaninge, in navy, red and turquoise short-sleeved shirts, white trousers and golden high-top sneakers, a line of DIGGI-LOO DIGGI-LEY each. They can be tested, and are negative, which is suspicious enough.

### Changed

- The question whether the high scores may be saved now reads FÅR SPELET SPARAS?, as the sound settings are saved with them.
- Everyone Blenke tests is drawn by the asset factory now: Tungelsta IF's juniors, Jordbro's children, Fredrika Bremergymnasiet's and Ribbyskolan's pupils, Skogås centrum's youngsters, Krigslida's larpers (the warrior's foam sword still taller than he is), the Jehovah's Witnesses, the Skogsmulle children, Paus bagarstuga's customers and the Latter-day Saints. They are taller than before, at the pensioner's scale, and hold up what they carry as they wave: the Watchtower, the bun bag, the Book of Mormon, the orc's foam club. Tungelsta IF's goal and banner and the sign over Fornborgs Färg och Parfym are the factory's too.
- The points for helping the pensioner pop up over her head, not in it.
- Västerhaninge's backdrop shows the small town it was: low houses of two to four floors behind the cottages (a lamella house under a tiled roof, a grey block, one of yellow-brown brick and the centre's shops), on a lawn with trees, in place of the tall blocks of flats.
- The HUD sits on a band of see-through dark across the top of the view, and the message line under it on a darker band edged in the message's colour, so neither melts into the white clouds.

### Development

- AGENTS.md describes the HUD's and the message line's bands.
- World 2, Nattstan, is a preview: it plays on localhost and in the `:latest` image, and a release leaves it out (`RELEASED` in `src/build.js`, written by the release workflow into its zip and image). In the preview, playing world 1 through opens it (said on the year's report), STARTA then asks which world, each world has its own high scores (left and right on TOPPLISTA), an opened world is saved, and the question whether the game may be saved also comes when a world first opens.
- Slussen, world 2's first level: the lock, the cloverleaf, the bus terminal in the rock, Saltsjöbanan and Katarinahissen up to Mosebacke, with night walkers to test, SL's chief inspector (who fines on contact) and a eurodance song; Sergels torg is world 2's second. Vertical platforms stacked in a column make a lift as tall as its shaft.
- Planned world 2's last three levels and its year's report, on facts about the rave commission checked against sources (`docs/spec.md`, `TODO.md`): Slussen, Stureplan and Finnboda varv in Nacka, where the rave club the commission was formed over stood.
- The save is version 4: a high-score list per world and the worlds opened; a version 3 save's list becomes Södertörn's.
- The music tests step past a world's card to the level, as the game now does.
- The levels are now kept by world (`WORLDS`: Södertörn, and Nattstan with Sergels torg), each numbered in its world; a game still plays world 1 alone.
- Sergels torg, world 2's first level (`?bana=sergel`), played by its id until world 2 has its own order: up from T-Centralen's platform through a dark passage and up the escalator, past the glass obelisk and Kulturhuset's chess players, and down to Plattan, where the commissioner for social affairs waits. Held to the game's rules by the tests. The balance tool counts a pit under a ceiling as a pit.
- Sergels torg's song: trip-hop in C minor, a broken beat under a deep bass, slow chords and a sparse tune.
- Sergels torg's boss, the commissioner for social affairs who wants Plattan cleared ("SOCIALBORGARRÅDET"), and Kulturhuset's chess players to test, drawn in code until the asset factory's batches 28 and 29; citizens still to be delivered can now be drawn in code too.
- Three more of world 2's night people, drawn in code until the asset factory's batch 27: the SL ticket inspector (`j`), whose touch costs a fine in points and holds Blenke a moment instead of a heart; the Stureplan brat (`l`), who lobs champagne corks and has nothing on him; and the bouncer (`<`), who can't be beaten and shoves Blenke back unhurt, to be jumped over. All three stand among the test level's enemies.
- The tagger for world 2 (`m`): paces, and sprays a short cloud of paint at Blenke close by; stomped as usual, carrying a spray can. Drawn in code until the asset factory's batch 27, as characters still to be delivered now can be; one stands among the test level's enemies.
- World 2's materials as tiles: Plattan's paving (`*`), cobbles (`+`) and the tunnelbana's wall tiles (`J`), drawn in code until the asset factory's batch 24, in the level editor's palette.
- Dark passages for world 2 (`&` in a level): drawn over in dithered ink, lit in pools round Blenke, by street lamps, a lit torch and glow sticks; in the level editor's palette and under the test level's walkway.
- The city's backdrop at night for world 2 (`city`): stars, the skyline with Stadshuset, Riddarholmskyrkan and Katarinahissen, the inner city's stone houses and the street, drawn in code until the asset factory's batch 23.
- Night levels for world 2: a level's `night: true` draws its tiles in darker, bluer colours (until the asset factory's night tiles), with a Natt box in the level editor.
- Fixed the level editor stopping as it opened, since the escalators: their look asked for a draft before one was open.
- Escalators for world 2: a diagonal run of `/` (up) or `z` (down) in a level is a slope that carries Blenke, walked up and down smoothly; drawn in code until the asset factory's batch 25, in the level editor's palette, and tried out on the test level.
- Planned world 2, the city after dark (`docs/spec.md`, portion 11 in `TODO.md`), and wrote its art order for the asset factory (batches 23–29).
- The release skill also updates the updates page's version tag, and greps the site for the previous version afterwards.
- Scenery and citizens no longer take a level character: they stand in each level's own `cast` (`{ type, col, row }`), as the bosses now do, and `src/levels/cast.js` is gone. That frees 40 characters for what comes. The level editor draws the cast into the rows while editing, writes it out as a cast, moves it with columns put in or taken out, and has a palette group for the bosses.
- Wired up the asset factory's batches 13–22 (`CITIZEN_SPRITES` now maps sheet to type) and deleted the code-drawn stand-ins in `src/art/`. A citizen sheet is held to its ordered frame with its origin under its feet (the wizard and the elf stand at [10, 25]), and a citizen's `height` to its figure.

## [0.7.1] - 2026-11-15

### Changed

- Västerhaninge's roadworks on Nynäsvägen have given way to the Mormons' temple of 1985, the first in Scandinavia: pale plaster with a spire, lawns and a reflecting pool to fall into. Elders on mission in white shirts and name tags wait by the gate, a bishop, a sister and the temple's president inside, and another sister on the lawn. Each speaks under a title, ÄLDSTE JOHNSON or SYSTER LARSEN, about the Book of Mormon, coffee and baptising their ancestors, and none of them drinks coffee or tea, which makes them suspects: every one is tested. Negative, all of them, their family trees cross-checked with the police register. The paperwork shield sits in a crate over the spire.

### Fixed

- A long plank across a room no longer shows the sky through the room under its middle (the laundry in Håga, the tall block in Trångsund, the temple's gallery).

### Development

- TODO.md's status says what 0.6.0 and 0.7.0 released.
- The Latter-day Saints are drawn in code until the asset factory delivers them (batch 22 in TODO.md); a citizen's line can carry a name, said before the plea.

## [0.7.0] - 2026-11-14

### Added

- Jordbro has a school: Lundaskolan, where class 1D of 1972 starts school, the children Rainer Hartleb filmed for the Jordbro films until 2014. Four of them stand in the classroom and on the schoolyard, talk about the film, the Guldbagge and the pizzeria they will run, and can of course be tested. Negative, every one.

- Handen has Fredrika Bremergymnasiet on Dalarövägen, between the centre and the esker: two storeys of classrooms and a lawn with four pupils in parkas and bell-bottoms, who talk about free periods, Fredrika Bremer's Hertha and turning eighteen, and can be tested. Negative, all of them.

- Skogås has Fornborgs Färg och Parfym in the centre, thinner on one shelf and perfume on the next, its sign with the orange castle tower on the roof and a technician testing the perfume inside. Four youngsters in denim jackets hang about outside, talk about perfume for mum, a video and a moped that isn't tuned, and can be tested. Negative, all of them.

- Krigslida has youngsters larping by the fields, in home-made costumes: a wizard in a bedsheet robe with a broomstick staff, an elf with a bow, an orc in green war paint, a thief in a hood and a warrior with a foam sword taller than he is. A castle of planks stands among them and a technician waits at the end. They talk about the potion that is only squash, chamomile and mum's make-up, and every one of them can be tested. Negative, all of them.

- Västerhaninge's Ribbyskolan has pupils: three sit through the drug education lesson and a fourth waits by the slide in the yard, in college sweaters and corduroys with their school backpacks. They talk about the lesson, the packed lunch in the bag and the school bus, and can be tested. Negative, all of them.

- Södertörns villastad has Rikets sal, the Jehovah's Witnesses' Kingdom Hall in Farsta strand: a low brick hall with a crate over its roof, two witnesses at the meeting inside and two going door to door outside, in dark suits with briefcases and the Watchtower. The police knock on doors too, so Blenke tests them. Negative, all of them, and their sobriety noted as suspicious.

- Trångsund has woods between Fållan and Bellmanslindarna, where children of five wait for Skogsmulle in bobble hats, anoraks and rubber boots, one on a knoll, with planks up to a crate and a dealer at the edge of the woods. Skogsmulle only came to Trångsund in 1970; the police were there first. The first of them greets Kolikok, and they talk about mushrooms and the squash in their thermos, and can be tested. Negative, all of them.

- Västerhaninge has Paus bagarstuga in the centre, a bakery in old country style among the concrete, its customers out for fika with bags of poppy-seed buns. Poppy seeds can make a urine test positive, so for once the tests are: POSITIVT, all of them, the bun seized and the baker sent for. A bun lies in a crate over the roof as minor possession, and a technician confirms it all.

### Changed

- Testing a youngster, a pupil, a larper, a witness or a Skogsmulle child now gives Blenke a urine sample: the counter goes up by one (two under the super bladder), the sample goes with him to the filling station, and the gauge's MAX counts them. Helping a pensioner still gives nothing.

- Citizens standing close together no longer talk over each other: only the nearest one asks and waves, and the others wait while one says thanks.

- Every level's clock now follows its length, three quarters of a second a tile: Tungelsta 370 s, Krigslida 330 s (with the larpers), Västerhaninge 320 s (with Paus bagarstuga), Jordbro 350 s, Handen 370 s (with Fredrika Bremergymnasiet), Skogås 330 s (with Fornborgs), Trångsund 330 s (with the woods) and Södertörns villastad 320 s (with Rikets sal).

### Development

- TODO: youngsters larping classic fantasy by Krigslida's fields, to be urine-tested, the warrior with an enormous sword.
- Tests hold each level's clock to its length and each boss to its arena, the level editor warns when a level's time doesn't fit its width, and the balance script shows the clock the width gives.
- Jordbro's children, Fredrika Bremergymnasiet's pupils, Skogås centrum's youngsters and Fornborgs sign, and Krigslida's larpers, Ribbyskolan's pupils, the witnesses at Rikets sal, the Skogsmulle children and Paus bagarstuga's customers are drawn in code until the asset factory delivers them (batches 14 to 21 in TODO.md), the citizens hung as delivered ones by a shared helper, which takes a bigger frame for the warrior's sword.
- A `release` skill (the release, then the game's pages in narko-sites) and a `level-import` skill (merging the level editor's exports three ways, so changes made since the export stay); the verify skill starts each session on a fresh profile (a reused one ran cached modules), checks a phone's touch screens headless and points at the sound tests and the listening page; the code review covers `tools/` and its playbook holds reviewers to the rules on determinism, smooth scrolling, the delivered art and the level text.

## [0.6.0] - 2026-11-13

### Added

- Tungelsta IF in Tungelsta: Café Hörnan on its hill, where the club was formed in 1921, with a phone booth outside, and below it the club's pitch with two goals, its orange and black banner and three juniors out to train. The act key tests them now (C: TESTA): always negative, and worth as little as helping a pensioner.
- Extra lives and hearts: every level has a crate with an extra life (Blenke's head) about its middle and one with a heart in its last third, in a crate of its own or in place of a coffee, money, a carrier bag or a test tube. A heart gives back a heart lost, and every hundred urine samples collected over the game earn an extra life too. Each has a sound of its own.

### Changed

- The ten subcultures are drawn by the asset factory now, with what they drop, throw and carry: the hippie's notes, the skater's board, the raggare's car and the progg activist's banner.
- Tungelsta and Krigslida have something on the horizon instead of empty sky: Hanveden's forested ridge far off, and fields of rye, oats, stubble and ploughed earth before the forest's edge, with a barn among them, drawn by the asset factory.
- The beer crate, the thermos, the torch and the megaphone, the wooden, rendered and sheet-metal facades, the greenhouse glass, the runestone and the station's name board are drawn by the asset factory too.
- If the game's pictures fail to load, the page says so (“Spelets grafik kunde inte laddas. Ladda om sidan.”) instead of showing older stand-ins.
- The eight levels' bosses throw half as often: every 3.6 seconds at first, and every 2.2 at their angriest.
- The enemies whose throws hurt wait half as long again between them: the bureaucrat every 3.3 seconds, the synth every 3.6, the technician every 3.9 and the ideologue every 4.8. The raver's harmless glow sticks come as often as before.
- The headbanger stage-dives at half the speed, reaching half as far, as high as before.
- Krigslida's church tower stands a tile lower and wider at its foot, with room on top to stand and jump into the crate over it.

### Fixed

- Tungelsta's boss, the temperance lodge's chairman, waits in the arena before the gate again, as the other levels' bosses do, instead of out at Hanveden's edge.

### Development

- A `factory-delivery` skill for wiring up the asset factory's deliveries, and `tools/sheetinfo.js` to describe the delivered sheets (the new ones by default) or print a frame's pixels; the verify skill uses a port of its own, reads the page's console, starts a level from the title and shows the level editor as a view of all the art; AGENTS.md says plainly when a subagent is worth it.
- Batches 10 and 11 from the asset factory wired up (`AWAITING` gone from `src/sprites.js`); the sheet tests hold an enemy's frames to the ones drawn in code (act frames, height, lift off the ground), let an odd-width item's origin sit half a pixel either side of its middle, and check every level's name on the delivered board.
- TODO.md brought up to date after 0.5.1 (the released levels, subcultures, scenery and facades taken off; balancing listed) and lists batches 10 and 11 ordered from the asset factory: the subcultures with their evidence, throws and the four new props, and world 1's last pieces (the wooden, rendered and sheet-metal facades, the greenhouse glass, the runestone and the station's name board); batch 12 orders the countryside's two backdrop layers, Hanveden and the fields.
- The code-drawn stand-ins for everything the asset factory has delivered are gone (about 2,000 lines of `src/art/`): the renderer cuts every picture from its sheet and refuses to start without one, `src/art/` keeps only what the factory never drew, the HUD lays its icons out by `ICON_SIZES`, and the sheet tests hold the sheets to the game's own sizes instead of the code's and require everything the game draws to be delivered; the factory-delivery skill, AGENTS.md and the spec's Blenke follow.
- Citizens carry their own lines and what the act key does to them (help or test); Tungelsta IF's junior, goal and banner are drawn in code (`src/art/tif.js`) until the factory's batch 13, ordered in TODO.md, and the editor's palette has them.
- Batch 12 from the asset factory wired up: Hanveden and the fields are backdrop sheets (`BACKGROUND_SPRITES`), their code-drawn layers and the renderer's stand-in path for a layer gone.
- The level test holds every level's boss to standing past its last checkpoint, in the arena.
- An extra life and a heart are the HUD's own pictures (`ITEM_HUD_LOOKS` in `src/sprites.js`), new in the level editor's palette (`ü`, `ç`) and the balance script; a level test holds every level to one of each in a crate, where they belong.

## [0.5.1] - 2026-11-12

### Added

- Four new things for Blenke to pick up and throw besides the cone. A
  red crate of folköl: heavy, a short throw, and lying still it is
  something to stand on. A thermos of police coffee: it splashes where
  it lands and strikes every enemy near it. A torch: it lies shining the
  way it was thrown and shows what is hidden in its light. A megaphone:
  it lies blaring slogans and draws the enemies near it over to listen
  (but not the bosses, and not the raggare). The crate stands outside
  Folkets hus in Handen, the thermos at the front of the war on drugs in
  Krigslida, the torch on the ridge by Lännafortet in Skogås and the
  megaphone among the cones at Fållan in Trångsund; all four are on the
  test level too.

- Six new colours for buildings, besides the yellow wooden panelling
  and the red brick: wooden panelling in Falu red, green, blue and a
  brown stain, a light rendered facade and the seventies' orange sheet
  metal. In the level editor they are under "Mark och väggar".

### Changed

- Everything Blenke throws takes three throws. Each throw chips and
  cracks it a little more, and the third breaks it in a shower of pieces
  (the torch and the megaphone shine and blare once more first). The
  cone too.
- Any thrown prop now beats the progg activist and wounds a boss, not
  only the cone.
- The eight levels, as edited by hand in the level editor. The
  subcultures are out on the commuter line: goths, ravers, punks,
  headbangers, the hippie, synths, the skater, progg activists and a
  raggare cruising in Villastad, some of them in the hidden rooms. The
  new things to throw lie about on every level, there are more crates
  and planks, and the buildings wear the new colours: orange sheet
  metal in Tungelsta, a rendered church and Falu red and blue houses in
  Krigslida, brown-stained wood in Handen. Krigslida has a Volvo and
  Västerhaninge a moped, and in Västerhaninge three moving platforms
  climb past the old courthouse to two crates high above it.
- More to throw in Tungelsta, Krigslida and Västerhaninge: cones,
  thermoses, crates of folköl and torches. On the roof of Västerhaninge's
  centre a torch stands where mandatory testing was.

### Development

- tests/props.test.js for the props in play; the props' worn looks and
  the torch's light are checked like all art; the new props await sheets
  from the factory (`AWAITING.props`).
- Level characters beyond ASCII are guarded by tests: one code unit,
  printable, precomposed, Latin-1, no look-alikes; level rows in NFC.

## [0.5.0] - 2026-11-11

### Added

- A secret passage under the slab block in Södertörns villastad: down
  through the asphalt, a crawl along the tunnel, and up again.
- Gula Villan in Tungelsta, by the station: the cultural association
  Musikcentralen's rehearsal rooms on two floors, a synth playing in one
  of them, and behind the villa Trädgårdsrocken's stage of pallets with
  a hippie strumming on it. A phone booth by the bike rack outside means
  a lost life no longer sends Blenke back to the station.
- Every level ends with a boss of its own, in an arena with a barrier
  that lifts only when the boss is beaten. Each takes five stomps, gets angrier, throws what its trade
  runs on and has its say: the temperance lodge's chairman in Tungelsta
  (AVHÅLLSAMHET!), the general of the war on drugs in Krigslida, the
  judge in Västerhaninge, the social secretary with
  the compulsory-care forms in Jordbro, the new kommun's councillor in
  Handen, Beatebergsanstalten's warden in Skogås, the radiation
  inspector from Ågestaverket in Trångsund, and in Södertörns villastad,
  the last, the minister.
- Ultrakåken in Handen: the old villa on Källvägen 9 where, in the 1980s,
  some 2 000 bands played and the buns were baked on the spot. A punk
  pogos and a headbanger stage-dives on its stage, the first of the
  subcultures in a level of the game; the rehearsal room is up through
  the floor, and a bike rack and a moped stand outside.
- Three new levels between Jordbro and Södertörns villastad, in the
  order the commuter train runs: BANA 5, Handen in 1971 (the wooden
  station house of 1901, Övre Rudan and its bathing raft, Handens centrum and Nämndhuset,
  the new Haninge kommun's brick tower, Folkets hus on the esker
  Söderbymalm, Rudans gård and the water tower); BANA 6, Skogås in the
  early 1980s (the open-air centre and the fire station, a point
  block, Skogåshallen's pool, Lännafortet of 1914 and
  Beatebergsanstalten); and BANA 7, Trångsund on 1 May 1969 (the
  narrow sound in Drevviken, the tall block and Tacksägelsekyrkan, the
  motorway protests at Fållan, Bellmanslindarna and Ågestaverket, the
  nuclear plant in the rock, its cooling tower leaking). Each has two
  hidden rooms, six power-ups and a song of its own: a dance band's
  foxtrot, new wave, and a surf guitar's spy theme. Södertörns
  villastad is now BANA 8.
- Every level has its own music: an unhurried evening visa in Tungelsta,
  the garden town, with a harp picking under it; fife and drum in
  Krigslida; 1970s disco funk in Västerhaninge; a machine of a song in
  Jordbro, a sequencer running under a cold tune; and a summer hit with
  calypso bass and steel drums in Södertörns villastad. Förorten keeps
  the old suburbs' theme.
- The first of ten new characters, the subcultures, to try out on
  `?bana=figurer` (they belong to no level yet): the hippie, who wanders
  with his guitar and sits down to strum it, notes rising. Near him
  everything is mellow and Blenke walks slower. Put out of action, he
  gives away the sign the police's brochure looked for (LÅNGT HÅR) and
  drops a bag of herbal tea, logged as evidence.
- The headbanger: he bangs his head to his cassette player and, when
  Blenke comes near, stage-dives at him in a long arc, then gets up and
  bangs on. Sign: LYSSNAR PÅ HÅRDROCK; he drops a cassette.
- The punk: she pogos, bouncing high on the spot and now and then
  sideways. Her mohawk is sharp, so landing on her on the way up hurts;
  stomp her at the bottom of a bounce. Sign: SÄKERHETSNÅLAR; she drops a
  fanzine.
- The synth: he moves like a machine, a beat walking and a beat standing,
  and plays arpeggios that leave his keytar as square waves, stepping up
  and down as they fly. Sign: SVART SMINK; he drops a floppy disk.
- The breakdancer: he spins on his head on a piece of cardboard, his legs
  flying, and landing on him then hurts; between spins he freezes with
  his arms crossed (FRYS!, and a record scratch), and only then can he be
  stomped. Sign: KEPS; he drops a mixtape.
- The raver: she dances, hopping to the beat, and blows her whistle as
  she lobs glow sticks towards Blenke. They hurt nobody: they lie glowing
  a while and show what is hidden near them. Sign: VISSELPIPA; she drops
  a water bottle.
- The goth: he stands unseen in the shadows until Blenke comes close,
  then fades in with a sigh and drifts slowly towards him, and fades
  again once Blenke has gone. Unseen, he can neither hurt nor be hurt.
  Sign: KLÄR SIG I SVART; he drops a candle.
- The raggare: he cruises slowly back and forth in a big red 1950s
  American car, a beer in hand. Its roof carries Blenke like a moving
  platform (SKÅL, KONSTAPELN! and a honk), its side hurts, and he can't
  be beaten, by a cone either: alcohol is the legal drug. He doesn't
  count in the police report.
- The progg activist: she marches back and forth with a banner held high
  on a pole, and Blenke can ride on the banner. Under it she can't be
  stomped (landing on her hurts); only a thrown cone beats her, and her
  banner goes down with her. Sign: POLITISKT ENGAGEMANG; she drops a
  stencilled leaflet.
- The skater: he rolls fast and ollies over gaps, kerbs and Blenke.
  Stomped, he falls off and his board rolls on by itself for a while, and
  Blenke can ride it. Sign: VIDA BYXOR; he drops a can of spray paint.

- BANA 5: SÖDERTÖRNS VILLASTAD, set in the 1970s and
  80s where the villa town of 1901 stood. From the station that still
  bears its name, down under the tracks (or over them, which is
  forbidden), past the slab block that replaced the villas, through the
  yellow wooden villas left by Magelungen (a study circle on the
  drug-free society upstairs, something growing in the cellar), across
  Farsta strandbad on the jetty, pedal boats and the diving tower, to the
  tunnelbana's last stop, where the live track has to be jumped. Seven
  new signs to read, and the station's own name board.
- BANA 3: VÄSTERHANINGE: the station house coming down as the
  commuter trains arrive, the centre of 1969 cut open with a car park on
  its roof, Nynäsvägen dug up, a laundry in Håga that washes everything
  but money, Ribbyskolan's drug education, and the old courthouse,
  moved fifteen metres for the road.
- BANA 2: KRIGSLIDA, in 1980: the new halt in the fields, a hill of
  ancient graves with its runestone, the gravel pit, Lidakyrkan, new
  the autumn before where the mission house Elimsborg stood (its old
  cellar still under the floor), the fields of the referendum's three
  lines, Krigslida farm being searched, and the front line of the war on
  drugs. Every station
  now shows its own name on its board.
- BANA 4: JORDBRO, in the 1970s:
  the commuter trains' new platform and its walkway tunnel, the grave
  field the railway cuts through, a slab block of 1963 with a flat
  someone would rather keep hidden, a footbridge over the old
  Nynäsvägen, the low shops of Jordbro centrum round Hurtigs torg,
  Bröderna Hedlunds Rörverk with its leaking pipes and a pickling bath,
  and the gravel pits where Stockholm's airport nearly went. Seven signs,
  and three phone booths on the way.
- BANA 1: TUNGELSTA, the garden town: Boberg's
  yellow station house, the plots AB Hem på Landet sold to gardeners,
  Rosenborgs handelsträdgård's greenhouses of sweet peas and their
  boiler chimney, the electric society's transformer tower (whose
  cellar uses more power than a greenhouse should), the old fire station
  and the church's bell tower, and a hill at Hanveden's edge to see the
  moon from.

### Changed

- The park bench stands on proper cast-iron legs, its seat at knee
  height, and the bin shed has given up sorting: one big green
  container, overflowing with sacks, an old TV, a bicycle wheel, bottles
  and a mattress, as rubbish was thrown out in the seventies.
- Each level shows a backdrop that fits its place and its years. The
  Globe, built 1986–89, no longer stands on the horizon of the levels
  set in the 1970s and 80s (Västerhaninge, Jordbro, Södertörns
  villastad), and Tungelsta and Krigslida, fields, greenhouses and
  forest, have no blocks of flats behind them: only red cottages and
  trees. Förorten and the title keep the suburb as it is now.
- The game now follows the commuter train in from the south, five
  levels numbered simply BANA 1 to 5: Tungelsta, Krigslida,
  Västerhaninge, Jordbro and Södertörns villastad. Förorten, the first
  level, rests out of the game for now (it can still be started with
  `?bana=forort-1`).

- New pictures for everything to collect: the urine samples, minor
  possession, the evidence, the bonus finds and the six power-ups, drawn
  by the asset factory. The HUD's icons for samples, possession and the
  power-up at work are the same pictures, and a power-up still glows
  round its own outline.
- The HUD's hearts and Blenke's head for the lives are new too, the head
  in his 1970s peaked cap like the rest of him, and so is the page's
  icon.
- The suburb's furniture is redrawn: the bus stop, the swings, the slide,
  the benches, the street lamps, the bin shed and the parking sign, and so
  are the goal's waving flag, the traffic cone and the signposts.
- The police barrier before the prosecutor, the inside of secret rooms
  and cut-open buildings, the moving platforms and the sewage pouring
  from leaking pipes are redrawn as well.
- The pensioner is redrawn, waving a hand overhead while pleading for
  help, and so is the police station at the end of every level, with
  its yellow filling pump.
- The power-ups at work are redrawn: the helicopter's rotor, the coffee's
  steam, the form and the banknote circling Blenke, the swollen sample
  bag and the sparkle over hidden finds. Förorten is now drawn entirely
  by the asset factory.
- The levels are numbered by the order they are played in, and every
  level ends the same way, with the goal's pole and the filling station.

### Development

- A level editor, `tools/editor.html` (served with the repo): paint, fill, select, move, copy and paste with the game's art, drag from the palette, put in or take out columns, edit the fields and signs, see the parser's errors and the level's numbers as it changes, and export a level file in the shape of `src/levels/`, or open one; `tools/editor/model.js` is tested in `tests/editor.test.js`. The sheet loader moved from `main.js` to `src/sheets.js`, and `tools/balance.js`'s numbers to `tools/levelstats.js`, so the editor uses them too.
- TODO.md lists what is left for the editor (sections kept, a play-test button) and a look at Lidakyrkan in the browser.
- The level editor plays its draft: Provspela opens the game on it in a tab of its own (`?bana=editor`, read from the editor's kept draft by `tools/editor/play.js`, on a local server only); tested in `tests/editor.test.js`.
- The level editor keeps a level file's sections and their comments: opened and written out unchanged, each of the game's level files comes back byte for byte; columns put in or taken out widen or narrow their section, and the sections' names and boundaries show over the level. Tested in `tests/editor.test.js`.
- A level names its backdrop (`backdrop`: one of `BACKDROPS` in `src/backdrop.js`, the layers it shows; the suburb's when left out), checked as it is parsed; the level editor sets it and keeps it. Tested in `tests/level.test.js` and `tests/backdrop.test.js`.
- Handen, Skogås and Trångsund: their facts woven in from Swedish Wikipedia and Stockholms läns museum, their jumps laid out by Blenke's measured reach (4.4 tiles up at a walk, 6.8 across at a run); the playing-order test and the editor's byte-for-byte round trip cover them.
- Enemies can have lines said as Blenke comes near and a brochure sign shown when beaten; evidence carried by enemies needs no level character; `AWAITING` in `src/sprites.js` lists what waits for the factory's sheets; `tests/subcultures.test.js` covers the new characters.
- A level's cast (`src/levels/cast.js`) places enemies and citizens by column, outside the level's rows; a try-out level, `?bana=figurer`, has a stretch for each new character.
- `docs/spec.md` designs ten more characters, the subcultures (hippie, headbanger, punk, raggare, synth, progg activist, skater, breakdancer, raver, goth); all are built, and AGENTS.md, the spec and TODO.md say so.
- The playing order is one list in `src/levels/index.js`; `finish.js` is the shared ending; tests hold every level to both.
- A named piece of scenery (the station's name board) takes the level's `stationName`.
- New code-drawn pieces: glass (`g`) and a runestone (`0`).
- Five new songs in `src/music/`, one per level; a test holds every level of the game to a song of its own, and `tools/audition.js` lists them.
- A level's title is numbered by its place in `PLAYING_ORDER` alone; levels no longer name a `world`, and Förorten is among `TRY_LEVELS`.
- The factory's scenery, goal, cone and sign sheets are wired in (`SCENERY_SPRITES`, `GOAL_SPRITE`, `PROP_SPRITES`, `SIGN_SPRITE`), each placed by its origin; so are the gate, the room, the platform and the leak (`PLATFORM_SPRITE`, `LEAK_SPRITE`), the leak's stacked pieces now all showing the same frame. Sheets with one played animation share `playedAnimation`. The pensioner (`CITIZEN_SPRITES`, playing the sheet's own stand and wave) and the station's house and pump (`STATION_SPRITES`) are wired in too, and the power-up effects (`EFFECT_SPRITES`), now placed by their origin.
- The factory's item and HUD sheets are wired in (`ITEM_SPRITES`, `HUD_SPRITES`); items are placed by their origin, `fromRgba` lets a delivered picture's outline make the glow, and the favicon test follows the delivered head.

- 0.4.0 is released, the game's page updated for it, and both run on the server; portion 9 is done.
- Docs brought up to date: TODO.md lists only the open art (world 1's last four pieces) and a release step, AGENTS.md's status and art notes name what is unreleased and still code-drawn, the README lists the level ids and the spec notes world 1's real places.
- TODO.md lists batch 8, ten pieces of period scenery ordered from the asset factory (a kiosk, a carpet-beating rack, a mailbox, a bike rack, a moped, a Volvo 142, an election hut, a milk-churn stand, a flagpole and a shopping trolley).
- Batch 8 delivered and wired in: eleven new pieces of scenery (`J+j&<z()*l/`, the election hut as two pieces, the parties' `(` and the referendum's `)`), drawn only from their sheets; scenery plays a sheet's animation (the flagpole's pennant), a sheet can draw several pieces a frame each (`sceneryLook`), and the editor's palette has them under Kulisser från förr. Tested in `tests/sprites.test.js`.
- Secret asphalt (`[`): a secret room's wall hidden in asphalt, drawn with the asphalt sheet and no tell, revealed and counted like the secret wall `:`; in the editor's palette. Tested in `tests/level.test.js`, `tests/report.test.js` and `tests/world.test.js`.
- Secret asphalt has the asphalt's code-drawn art too, which `tests/art.test.js` asks of every tile and the secret-asphalt commit missed.
- The level editor zooms to 1,5× too, to see more columns than at 2× while the pixels stay large.
- The level editor's view moves with the arrow keys, a tile at a time, or half the view with Shift.
- TODO.md lists batch 9, a boss of its own for each level, ordered from the asset factory.
- A test holds every level's signs to the message line's width (Ultrakåken's first wording ran 16 pixels past the view).
- Batch 9, the eight bosses' sheets, delivered and wired in (`ENEMY_SPRITES`; the prosecutor's picture stands in if one fails to load). The prosecutor's fight is every boss's (`bossLines`, `skims`, `title` in `ENEMIES`), a gate opens once every boss left of it is beaten, and enemies placed only by a cast need no character. Tested in the level, world, AI, art, sprite and editor tests.
- Västerhaninge's courthouse no longer holds the prosecutor and his barrier, so the judge is its only boss, and the courthouse's sign names the judge instead.
- The level editor draws the cast by type, so each level's boss shows, faint, in its arena.
- The levels' checkpoints rearranged in the editor: some moved, and the arenas' own phone booths taken out except in Tungelsta.
- `exports/`, where the level editor's files land before they go into `src/levels/`, is ignored by git.

## [0.4.0] - 2026-11-08

### Added

- The game can be played with the fingers on a phone or tablet: a pad on
  the left walks left and right and crouches (pushed out towards its rim
  Blenke runs), and on the right a big button jumps and a smaller one
  helps, reads, lifts and throws; a button in the corner pauses. They
  show from the start on a touch screen, and on a computer once the
  screen is touched, and go away again at a key. Sound starts at the
  first touch.
- The menus and screens can be tapped, or clicked: a tapped choice is
  taken, the volumes are set by tapping their bars, and a tap goes on
  wherever the game waits for Enter. Played by touch the screens say
  "TRYCK PÅ SKÄRMEN" instead of naming keys, the controls screen tells
  the touch controls, the sound settings get a line to turn all sound
  off and on, and the prompt over a citizen or sign names no key.
- On a phone the game goes fullscreen and turns sideways at the first
  touch, where the browser allows it. Where it can't (an iPhone), a
  phone held upright is asked to turn ("VÄND TELEFONEN") and the play
  waits under the pause menu until it is. Where a tap turns it, an
  upright phone is told so ("TRYCK PÅ SKÄRMEN") until the first touch.
- A police station stands past the goal of world 1-1, with a filling
  station outside. Once the level is completed Blenke walks up to it by
  himself, plugs in his hose and pours every urine sample he carries into
  it: the PROV counter drains while the needle on the pump's gauge swings
  from 0 towards MAX (all the samples the level holds) and stops where
  his haul puts it, with a gurgle, a click and a ding (a little fanfare
  for a full tank).
- The police performance report pays a urine bonus on its own line under
  the time bonus: 20 points for every sample poured into the filling
  station. A full tank (the needle at MAX) doubles it once it has been
  counted in, with a fanfare.

### Changed

- A high score is signed with a three-letter tag, arcade style, in big
  letters: ↑ and ↓ turn a letter, ← and → move between the three, and
  Enter moves on and signs from the last; the letters can be typed too.
  By touch, tap the arrows over and under each letter and KLAR. The
  made-up officers on a new list sign with tags of their own, and the
  names on a list saved before are cut to their first three letters.
- A find is gone the moment it is picked up, instead of leaping up and
  blinking out; its sparkle and points still show.
- Blenke, the enemies, the citizens and everything else on a lawn now
  stand in the grass: its blades reach up in front of their feet. Pickups
  lie on top of the blades, so even the small ones show whole.
- The backdrop draws far faster on large screens: on a 4K canvas without
  a graphics card the game went from about 32 to 53 frames a second.
- The F2 panel shows how long the game spends stepping and drawing each
  frame.
- Power-ups stand out from the plain finds: they glow round their outline
  in shifting hi-vis yellow and blue light, and glitter in the same
  colours (the police coffee no longer looks like any cup of coffee).
- The parking lot in world 1-1 has one police car instead of three.
- Every enemy is redrawn by hand at the size it had: the stoner with his
  beanie and smouldering joint, the hooded dealer in shades and a gold
  chain, the party people in three loud colours punching the air, the
  bureaucrat holding out his form, the technician raising a test tube,
  the ideologue shouting into a megaphone and the prosecutor lifting his
  binder of charges.
- What the enemies throw is redrawn by hand at the size it had: the
  bureaucrat's form turns over as it flutters down, the technician's test
  tube and the prosecutor's binder tumble through the air, his document
  flaps along the floor and the ideologue's shout flashes. Everything
  thrown faces the way it flies, so a shout's tail points back at the
  one who shouted.
- Ranks are earned by points rather than by urine samples, so every stomp,
  find and bonus counts towards the next promotion. The made-up officers
  on a new high score list carry the ranks their points earn.

### Fixed

- While the level stands still after a lost life, at the goal or at the
  game over, a patch of slime, the canal or a pipe could keep bubbling,
  glinting or spraying every frame; now the surroundings rest too.
- Losing the last heart to one enemy no longer lets Blenke stomp another
  in the same moment, scoring points and a bounce as he goes down.
- A key pressed just as the window lost focus no longer stays held, with
  Blenke running on by himself when you come back.

### Development

- `src/touch.js` lays out the touch controls and turns fingers into touch
  keys for the input (`TOUCH_ACTIONS`); `src/art/touch.js` draws them.
  Taps on the screens are resolved by `tapAt` in `src/screens.js` and
  reach the game as the input's taps.
- The save is version 3, with a migration from version 2 cutting names to
  tags; Enter no longer means `submit`.
- The spec says phones play by touch and scores are signed with tags.
- Fullscreen and the sideways lock are asked for as the finger lifts, the
  only moment a browser counts a touch as the go-ahead (found on a Pixel 8).
- The mobile portion is done after the Android try; the iPhone check is
  left in the plan's Features.
- `src/fringe.js` says which lawn tiles grow a fringe, how many rows it
  takes and how far pickups are lifted above it; a test holds the delivered and the code-drawn lawn to leaving no
  gap under it.
- `src/backdrop.js` splits each backdrop layer into bands to fill or draw
  in columns; a test redraws every layer from its bands, pixel for pixel.
- `outline` in `src/pixels.js` rings a picture in a colour; tests hold the
  power-ups' glow to their outlines and their glitter to themselves.
- `src/station.js` runs the filling station and `src/art/station.js` draws it; tests step it through and hold every level of the game to one.
- The verify skill's Chromium profile folder is named after blenkehusis.
- The factory's game folder is `games/blenkehusis` now; the comments and docs point there.
- The asset factory's enemy sheets are delivered and drawn by their own origin (`ENEMY_SPRITES` in `src/sprites.js`); tests hold them to the code-drawn enemies' height.
- The asset factory's projectile sheets are delivered and drawn by their own origin (`PROJECTILE_SPRITES` in `src/sprites.js`); tests hold them to the code-drawn size, centred.
- TODO.md plans a filling station at the end of each level, with a urine bonus.
- TODO.md plans fewer police cars, a countryside level and lower flats for the suburb.
- TODO.md leaves the code-drawn fallback for delivered art out of step until after the code-review audit.
- TODO.md plans portion 10: playing on a phone, with touch controls.
- TODO.md plans the rest of the art requests to the asset factory, in five batches.
- World 1-1's balance is accepted as it is for now, after the owner played it.
- The full code-review audit's findings are in `docs/code-review-2026-11-08-findings.md`.
- The audit's BUG-3 (every printable key held back from the browser) is won't-fix, and the playbook says why.
- The audit's code-quality findings are tidied: an unused import, a doubled clock step and a redundant ternary.
- The code-review audit is done; the release is what is left of the polish portion.

## [0.3.0] - 2026-11-08

### Added

- Sound, chiptune style: Blenke's jumps, landings (harder the further he
  falls) and bumps of the head, and a sound for each kind of find:
  urine samples ping, evidence beeps, bonus items arpeggiate and minor
  possession gets a small fanfare. A combo of pickups climbs the scale.
  Sound starts with the first key press and stops while the tab is
  hidden.
- Sounds for the rest of the level: getting hurt, the paperwork shield
  taking a hit, a life lost (a sad tune, a slide whistle into a pit, a
  sinking wobble in the water, a buzzer when time is up), stomping and
  striking enemies, the prosecutor's gavel as he wakes and the thud of
  each hit, crates splitting, every power-up with its own sound (coffee
  rush, stamp, scanner, ka-ching, gurgle, rotor) and one as it runs out,
  promotions, helping a citizen (half-hearted), signs, cones, secret
  rooms, checkpoints and the barrier lifting. Enemies throwing, dropping
  and shouting are heard when they are on screen.
- The clock sounds an alarm at 30 seconds left and ticks through the
  last ten.
- Sounds on the screens: the menus' mark moving and a choice taken,
  pausing and going on, moving on from a report or the game over, each
  letter typed for the high scores (and a buzz for one the name won't
  take), and the time bonus ticking into the score with a ka-ching at
  the end.
- Music: the title screens play a jaunty chiptune march, the police band
  at a ribbon cutting, with a bridge stamping its notes in triplicate.
- World 1 has its own bouncy theme, and the prosecutor a courtroom drama
  far too grand for 0.02 grams while he fights. Reaching the goal plays a
  short fanfare, the reports come with lift music, the game over slides
  sadly down, and a score that makes the list gets a fanfare of its own.
  The music stops while a lost life passes and starts again with Blenke.
- Pausing turns the music down, and leaving the window silences the game
  until you come back.
- M turns all sound off and on, on any screen but the name entry; a
  struck-through loudspeaker in the corner shows it is off.
- LJUD on the title and pause menus sets the music's and the effects'
  volume, ten steps each, with ← and →. The controls screen lists M.
- The sound settings are saved with the high scores, once you have said
  yes to saving; you are never asked for them alone.
- Particles: dust from Blenke's feet as he jumps, lands hard and skids
  round at a run; stars and a puff of smoke from a stomped enemy,
  splinters from a crate, a sparkle in each find's colours, stars when
  he is hurt, shredded forms when
  the paperwork shield takes a hit, a ring of sparkles at a promotion and
  confetti at the goal. The prosecutor sheds paperwork with every hit
  and goes out in a storm of forms.
- Anything falling into the canal or the slime splashes, with a sound:
  Blenke, a cone, a dropped bag.
- The surroundings stir: slime bubbles, the canal glints, and a leaking
  pipe sprays where its stream lands and drips between leaks.
- Blows land with weight: the world stops for a split second when Blenke
  stomps or strikes an enemy or is hurt, longer for each hit on the
  prosecutor and longest when he is beaten. A jump pressed in that
  moment still counts.
- The view shakes when the prosecutor is hit and beaten, as the barrier
  lifts, when Blenke is hurt, as a crate splits and on the hardest
  landings. It stays still if your system is set to reduce motion.
- A find leaps up from where it was and blinks out instead of vanishing.
  The score and the count it adds to hop on the HUD, a heart lost
  shakes as it greys, a life lost hops the lives, and a phone booth
  jolts as it lights up.
- Screen transitions: a level opens with an iris on Blenke, and the iris
  closes on him after a lost life (opening again where he starts over),
  at the goal before the report and before the game over. The menus,
  reports and lists fade in from black in a pixel dither; pausing is
  still at once.

### Changed

- Blenke has a new look from the asset factory: a dark blue uniform with
  a white strap across it.
- The parked police cars are the asset factory's: a white saloon with
  POLIS along its side and the blue and yellow stripes.
- The Globe rises on the horizon behind the blocks of flats, drifting
  past slower than they do; the water tower among the flats is gone.
- The title menu has LJUD, before Topplista, and the pause menu has it
  between Fortsätt and Avsluta. The consent question says the sound
  settings are saved too.
- The checkpoints are phone booths, where Blenke calls in his status
  report: dark until he passes, then lit.

### Development

- A chip synthesizer that renders sounds as sample data, with tests on
  every sound's start, peak, end and level; cues map the game's events to
  them, and a test fails on an event that is neither cued nor listed
  silent. Songs are written as text and rendered into seamless loops,
  a few voices a frame.
- A listening page, like the asset factory's for sprites:
  `node tools/audition.js <dir>` writes every effect and song as WAV
  files at the game's levels, with a page showing each one's waveform,
  numbers and checks (now shared with the tests in `src/soundcheck.js`).
- The save is version 2, with the sound settings; a migration brings a
  version 1 save up with the default settings, and a test loads one.
- Particles are data in the world (`src/particles.js`), on their own
  seed; a test fails on a world event that neither bursts nor is listed
  without one. The world's events say where they happened; the
  surroundings stir tile by tile on the world's clock, only near the view.
- A test holds a finished pickup's leap ended however far behind the
  world the drawing is.
- `node tools/balance.js` prints a level's numbers for balancing it:
  finds and points, how far the samples go up the ranks, the clock and
  the time bonus, the boss, and the checkpoints against the dangers.
- The hit-stop and the shake are a table by event in `src/impact.js`,
  held to every world event like the particles and the cues; the tests
  share one scan of the events the modules send.

## [0.2.0] - 2026-11-08

### Added

- A title screen: BLENKE HUSIS & URINJAKTEN in big arcade letters over the
  suburb drifting past, with a menu: Starta, Kontroller and Topplista.
- A controls screen, "enligt tjänsteföreskrift 1992:4", listing every
  key.
- A favicon: Blenke's head in his cap, as on the HUD.
- A game over screen: SPELET ÄR SLUT, the investigation is dropped, and
  the case file shows your rank, score, samples, possession, evidence,
  citizens neutralised and helped (not in the statistics) and where you
  were last seen.
- The police performance report after each level: samples, possession,
  evidence, secret rooms and citizens neutralised and helped, each found
  out of how many there were; the time bonus (10 points a second left)
  counting into your score; what the operation cost, what was seized and
  the cost per gram; and a verdict.
- The year's report after the last level adds the whole game up and
  names the officer of the year.
- High scores: a score that makes the top ten is signed with your name
  (typed, up to ten characters, å, ä and ö included), and the list shows
  with your entry picked out. Ten made-up officers start the list.
  Topplista on the title menu opens it.
- The high scores can be saved in your browser. The first time a score
  makes the list, the game asks first; say no and only that answer is
  kept, and you won't be asked again. A save that can't be read is kept
  aside rather than overwritten.
- Pause with Esc or P: the game stands still under a menu with Fortsätt and
  Avsluta. It also pauses by itself when you leave the window.

### Changed

- The score and lives now carry over from one level to the next.
- The game no longer starts over by itself: after the game over, or the
  last level, it goes on to the high scores and then the title. The game
  over line shows for two seconds before its screen, and the goal's for
  three before the report.

### Development

- The game's screens run as a state machine in `game.js`, with menus in
  `menu.js` and the screens laid out as data in `screens.js`; a key can mean
  several actions.
- The controls screen reads the key map, so it can't go stale; the font
  has arrows.
- `save.js` holds the save rules: consent first, a versioned and
  validated save, broken saves kept, and a tested migration chain.
- `report.js` counts what each level holds to be found (crates' and
  enemies' contents included) and the world tallies what was found.
- The README lists the menu keys and how the high scores are saved.

## [0.1.0] - 2026-11-08

### Added

- World 1-1, the suburbs, a complete level: the bus stop, the parking
  lot, the playground, a block of flats cut open (with a secret room
  somewhere), the canal, a cordoned-off area, the prosecutor's courtroom
  and the goal, furnished with a bus shelter, police cars, swings, a
  slide, benches, street lamps, a bin shed and parking signs.
- The prosecutor, a miniboss: he waits for Blenke, lobs binders of charges
  and skims documents along the floor, takes three hits (angrier after
  each, and he throws Blenke off his head) and lifts the barrier when
  beaten. He is worth half a crumb of cannabis.
- Checkpoints: once Blenke has passed one, a lost life starts him there.
- Reaching the goal's flagpole completes the level ("UPPDRAGET SLUTFÖRT.
  SKATTEPENGAR VÄL ANVÄNDA."), and the game goes on to the next one.
- Blenke can walk, run, jump, crouch and crawl on a test level. The jump goes
  higher the longer the button is held, and still works a moment after
  running off an edge or when pressed just before landing. Down and jump
  drop through thin platforms.
- The game is drawn at a fixed retro resolution and scaled to the window
  without stretching; the camera follows Blenke smoothly and looks ahead.
- Up arrow (and W) jump too.
- Pixel art: Blenke in uniform, cap and reflective vest, with his clipboard
  and urine sample bag, breathes and blinks standing still, and walks,
  runs, jumps, falls, ducks and crawls. The suburb has lawns, red brick,
  concrete, asphalt with kerbs, balconies and planks, in front of a sky
  with clouds, blocks of flats with a water tower, and row houses and trees
  that scroll past at different speeds.
- The level's name shows when it starts, in the game's own pixel font,
  which has å, ä and ö.
- Things to collect: urine samples in three sizes (a big jar counts as
  five samples, for the statistics), minor possession worth more than
  anything else, evidence (a plastic bag, an empty tin, a spoon, a test
  tube) and bonus items (police coffee, paperwork, a government directive,
  taxpayers' money). Some are hidden and only show when Blenke comes close.
- Pickups in quick succession raise a combo multiplier, up to ×5, and each
  pickup's points float up from where it was.
- Samples earn police ranks, from Polisaspirant up, and pickups, ranks and
  long spells of finding nothing earn satirical remarks under the HUD.
- A HUD with the rank and score, lives, samples, minor possession, the
  level, the time left (red when it runs short) and a slot for power-ups.
- Enemies: the stoner, who harms no one and hands out samples; the dealer,
  who runs when Blenke comes near; party people dancing about at random;
  the bureaucrat, who throws paperwork; the laboratory technician, who
  lobs test tubes; and the political ideologue, who paces and shouts
  slogans. Landing on one puts it out of action ("ÄNNU EN FARLIG
  MEDBORGARE OSKADLIGGJORD!") for fewer points than a crumb of cannabis,
  and some drop what they carry.
- Hazards: deep water, toxic slime, giant syringes, slippery urine
  puddles, police tape to jump over, leaking sewer pipes that spray on and
  off, and moving platforms that carry Blenke across water and up to
  ledges.
- Health and lives: Blenke has three hearts, shown over his lives. A hit
  knocks him back and leaves him blinking and safe for a moment; the last
  heart, a pit, deep water or the clock running out cost a life, with a
  remark, and he starts again at the start of the level. Losing the last
  life ends the game, which then starts over.
- Crates: jump into one from below, or hit it with a thrown cone, and what
  it holds pops out on top.
- Six power-ups, one at work at a time, shown in the HUD with the seconds
  left (blinking as they run out) and around Blenke: police coffee (faster
  running), the paperwork shield (takes one hit), mandatory testing (shows
  every hidden item), a budget increase (double points), the super bladder
  (every sample counts twice) and the police helicopter (hold jump to fly).
- C or E picks up a traffic cone and throws it: it puts an enemy out of
  action and opens crates. The same key helps citizens in need, for five
  points ("MEDBORGARE HJÄLPT. SYNS INTE I STATISTIKEN."), and reads signs.

### Changed

- Blenke and the suburb's ground, walls, platforms, hazards and crates
  are now the asset factory's pixel art, with a six-frame walk and run
  and animated water and slime.
- The backdrop is now the asset factory's pixel art too: sky, clouds,
  the blocks of flats with the water tower, and the falu-red row houses,
  their roofs the right way up and their windows evenly spaced up to the
  door.
- The game is now called Blenke Husis & Urinjakten.
- The police officer is now called Blenke Husis, Blenke for short.

### Fixed

- Blenke no longer shakes back and forth while running, and the view
  scrolls smoothly instead of in jerky steps: positions land on screen
  pixels rather than whole art pixels, and the camera eases its speed up
  and down instead of changing it at once.
- The scenery no longer judders while scrolling, at any window size, browser
  zoom or display scaling: each tile is drawn at its own place on screen
  instead of the whole scene being stretched, and the game uses every
  pixel of the screen exactly.
- Movement no longer judders in browsers that report uneven frame times
  (whatever moved on screen, Blenke or the scenery, stuttered): the game
  learns the screen's refresh rate and keeps to it.
- F2 shows a measuring panel with frame times, the screen's refresh rate
  and the canvas size, for tracking down stutter.

### Development

- The repository is now BlenkeHusis on GitHub, and the Docker image
  `ghcr.io/abenazer/blenkehusis` (the local container `blenkehusis`).
- Level format: checkpoints (C), the goal (G), scenery (1–8), a gate (|),
  secret walls (:) and rooms' insides (;), a level's title; markers in a
  room stand on the room. `?bana=<id>` starts at a level, the test level
  included. Tests for all of it and the prosecutor.
- The asset factory's first delivery: Blenke and the suburb's tiles as
  sprite sheets in `assets/sprites/`, drawn by the game, with the
  code-drawn art as a fallback; every delivery is checked by the tests
  (checksums, palette, sizes, pivots, animations, hazard surfaces).
  The second delivery adds the four backdrop layers, checked for their
  layer's size and the colour under them.
- Crates, power-ups, props, citizens and signs as pure modules with tests;
  the test level gained a section with all of them.
- Engine: fixed-step loop with interpolation, keyboard input, text levels,
  tile collision with one-way platforms, player movement and camera, with
  tests.
- Art as pixel data in the asset factory's palette (`src/art/`), with tests
  of its colours, sizes and animations and of which animation plays.
- Enemies, their AI and projectiles, hazard tiles, moving platforms, health
  and lives, with tests; the test level gained a stretch of enemies and
  one of hazards.
- The game's address, blenke.narkotikafritt.se, recorded for the server.
- Items, score, messages and the HUD layout as pure modules with tests;
  items placed on the test level.

- Project scaffold: HTML5 canvas page, node:test setup, CI and Docker image,
  agent conventions (`AGENTS.md`), review workflow, verify skill and safety
  hooks.
