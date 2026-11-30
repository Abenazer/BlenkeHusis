# TODO

Open work, newest first. Tick items off and delete them once done.

## Build plan

The game is built in portions from `docs/spec.md`, one at a time, in this
order. Each portion ends with the game playable, tested (`node --test
tests/` plus a look in the browser) and committed. A portion is planned in
detail when it starts, not before.

Portions 1–10 are done and released in 0.4.0.
0.5.0 and 0.5.1 released the eight levels along the commuter line (BANA
1 Tungelsta, 2 Krigslida, 3 Västerhaninge, 4 Jordbro, 5 Handen, 6
Skogås, 7 Trångsund, 8 Södertörns villastad), each with its own boss,
the ten subcultures, the period scenery, the new facades and the four
new props spread over them; Förorten, the first level generated, is a
try-out level (`?bana=forort-1`). 0.6.0 released Tungelsta IF, extra lives and hearts
on every level and the asset factory's subcultures, props and facades;
0.7.0 released citizens to test on every level (each test a urine
sample) and a clock that follows each level's length; the asset factory
has drawn them since (batches 13–22). 0.7.3 released an animal to test
in every level. Portion 11, world 2, is built (11a–11e) and waits, still
a preview, for the owner to play it through on localhost before 11f.

### Portion 11: world 2, the city after dark

Planned 2026-11-17 (the design in `docs/spec.md`, section 6): Stockholm's
inner city one night in the late 1990s, Blenke in the rave commission;
four levels, VÄRLD 2 BANA 1 Slussen, 2 Sergels torg, 3 Stureplan, 4
Finnboda varv's rave at dawn. Started on its own from the title once world 1
has been played through. The factory's batches 23–29 (under Art) are
ordered first, as the long pole; until one is delivered, what the
portion needs of it is drawn in `src/art/` and deleted on delivery. In
steps, each playable, tested and committed:

- [x] 11a. Night, in four steps:
  - [x] 11a1. Night tiles (2026-11-17): a level's `night: true` draws
        its tiles by night, each palette colour turned to a darker,
        bluer one (`src/art/night.js`) until batch 24 delivers the
        night sheets (then a test holds every night level to tiles that
        have one); the level editor has a Natt box and draws by it.
  - [x] 11a2. The city's backdrop (2026-11-17, `city` in `BACKDROPS`):
        the starry night sky, the skyline (Stadshuset, Riddarholmskyrkan,
        Katarinahissen), the inner city's stone houses with lit windows
        and a neon sign, and the street with lamps and parked cars, drawn
        in `src/art/city.js` until batch 23.
  - [x] 11a3. Darkness and light (2026-11-17): a dark passage (`&`, a
        tile of its own, what stands in it standing in the dark) is drawn
        over in the fade's dithered ink, lit per 4×4 block by Blenke's
        own round, a street lamp, a lit torch's beam and glow sticks
        (`src/darkness.js`); one under the test level's walkway.
  - [x] 11a4. New materials (2026-11-17), solid tiles of their own:
        Plattan's paving (`*`), cobbles (`+`) and the tunnelbana's wall
        tiles (`J`), drawn in `src/art/materials.js` until batch 24.
- [x] 11b. Escalators (2026-11-17): a diagonal run of `/` (up) or `z`
      (down) is a slope that carries, not steps as platforms: Blenke
      stands on it, walks up and down it smoothly and its belt carries
      him at 30 px/s; the steps are only drawn, moving along it
      (`src/escalators.js`, `tests/escalators.test.js`; one up and one
      down on the test level). Drawn in `src/art/escalator.js` until
      batch 25.
- [x] 11c. Sergels torg as the template level, built first and played by
      its id (`?bana=sergel`), not yet in the playing order (11d puts it
      in world 2). Planned 2026-11-17, in steps. What the factory hasn't
      delivered (batches 27–29) is drawn in code in `src/art/` and hung
      as its sheet would be; the delivery test leaves it out until it is
      delivered, and fails once it is and the code should go.
  - [x] 11c1. The tagger (2026-11-17, `tagger`, `m`), and drawing a
        character in code (`src/art/drawn.js`, `framed.js`): a hooded
        graffiti painter who paces and, with Blenke within 72 px, stops
        and sprays a short cloud of paint (`paint`) at him, which hurts;
        stomped as usual; carries a spray can (`sprayCan`). One among the
        test level's enemies.
  - [x] 11c2. The other three (2026-11-17), drawn in code: the ticket
        inspector (`ticketInspector`, `j`) paces and, with Blenke within
        64 px, stops and shows his card; touching him costs a fine of 120
        points (never below nothing) and holds Blenke 0.6 s, not a heart,
        then a spell of blinking safety. The Stureplan brat (`brat`, `l`)
        paces and lobs champagne corks (`cork`); stomped, he has nothing
        on him. The bouncer (`bouncer`, `<`, 24×30) stands facing Blenke,
        an arm out when he is close, and can't be beaten: touching him
        from the side or above shoves Blenke back unhurt; he is jumped
        over (a jump rises some 73 px). All three among the test level's
        enemies.
  - [x] 11c3. Kulturhuset's chess players to test (2026-11-17,
        `chessPlayer`: an old man in a flat cap with a white king), and
        the boss, the city's commissioner for social affairs
        (`socialCommissioner`, "SOCIALBORGARRÅDET", grey bob, glasses,
        red scarf), who wants Plattan cleared: throws paper, skims
        briefs, carries money. Both drawn in code, in the editor's
        palette; they first stand in Sergels torg (11c5).
  - [x] 11c4. Sergels torg's song (2026-11-17, `src/music/sergel.js`,
        `sergel`): trip-hop in C minor at 84 bpm, a broken beat, a deep
        bass that holds and pushes, slow chords and a sparse tune; two
        bars in, sixteen that loop. On the listening page for the owner.
  - [x] 11c5. The level (2026-11-17, `src/levels/sergel.js`, `?bana=sergel`,
        344 tiles, night, `city`, 260 s): T-Centralen's tiled platform
        and its live track (a pit), the unlit service passage with a
        raver, the escalator up to the square's upper level and the
        glass obelisk climbed by planks, Kulturhuset's glass front with
        its chess players and a cellar under secret asphalt, the
        escalator down to Plattan past a club and its bouncer, Plattan
        and the arena on it. 127 samples, the extra life 42 % and the
        heart 81 % of the way to the gate, three checkpoints. Held to
        the game's rules by the tests (`GAME_LEVELS` in
        `tests/helpers.js`) though not yet in a playing order. Played
        through the platform, the passage, the escalator and the street
        on a virtual display; the owner to play the rest and balance it.
- [x] 11d. Worlds in the game (decided 2026-11-17: a world card and
      "BANA n" within each world; the worlds are SÖDERTÖRN and NATTSTAN;
      world 2 can be chosen as soon as it is built, with Sergels torg
      alone for now, but no release until 11e), in three steps:
  - [x] 11d1. The worlds in the level index (2026-11-17): `WORLDS` (id,
        number, name, levels), each level numbered in its world and
        knowing it (`world`); `nextLevel` ends at a world's last;
        Sergels torg is world 2's first level. Nothing yet changes for
        the player.
  - [x] 11d2. The flow (2026-11-17): Starta asks which world once more
        than one is open (VÄLJ VÄRLD); a world's first level opens with
        its card (VÄRLD 2 in big lettering, NATTSTAN, a tagline, over
        the level's backdrop, the level's song), a few seconds or a key;
        finishing a world opens the next, told on the year's report
        (open for the page's life until 11d3 keeps it). A level asked
        for in the address starts at once (a world's first with its
        card). The rave commission's own year's report is left for 11e.
  - [x] 11d3. The save, version 4 (2026-11-17): a high-score list per
        world and the worlds opened (version 3's list becomes
        Södertörn's, Södertörn open), migrated and tested loading a
        version 3 save; a world the game doesn't know is kept for later.
        Topplista shows each open world's list, left and right to turn;
        after a game the world played. The consent question ("FÅR
        SPELET SPARAS?") comes at the first of a high score or a world
        opening.
- [x] 11e. The other three levels and the year's report (planned
      2026-11-17, the facts in `docs/spec.md`, section 6). World 2's
      order becomes BANA 1 Slussen, 2 Sergels torg, 3 Stureplan, 4
      Finnboda varv. Each level as Sergels torg was built (a generator
      for its sections, held to the game's rules by the tests, played
      on a virtual display as far as it goes), its new characters drawn
      in code until the factory's batches 27–29, in steps:
  - [x] 11e1. Slussen (2026-11-17, `src/levels/slussen.js`, BANA 1 of
        world 2, 336 tiles, 250 s): the lock crossed over its gates' walkway
        (deep water), the cloverleaf of 1935 over or under its road deck
        (dark), the bus terminal in the rock (its far bays dark but for a
        raver's glow sticks), Saltsjöbanan's terminus (the track a pit,
        the extra life over the canopy), Katarinahissen, a lift a hop up
        from the street that rides up its shaft (a column of `V`, as tall
        as it is), to the walkway with Gondolen under it (in by secret
        asphalt), and down from Mosebacke (the heart) to Södermalmstorg
        and its arena. Night walkers to test (`nightWalker`), SL's chief
        inspector, who fines on contact (`inspectorChief`), and its
        eurodance (`slussen`). 126 samples, three checkpoints. Played on a
        virtual display over the lock, the cloverleaf, the terminal and
        Saltsjöbanan; the lift ridden up in a simulation.
  - [x] 11e2. Stureplan, 02.00 (2026-11-19, `src/levels/stureplan.js`,
        BANA 3 of world 2, 328 tiles, 250 s): Kungsgatan's end, Svampen's
        concrete roof climbed over (its stem stops the street), the queue
        of clubbers to test (`clubber`), the velvet rope (`velvetRope`,
        the first scenery drawn in code) and the bouncer at an unnamed
        club's door, its dark dance floor and the lounge above, the VIP
        room behind the lounge hidden (money and possession, and nobody
        tested), the extra life up through the club's roof, the side
        streets' dark alley and gateway, Birger Jarlsgatan (the heart),
        and the club king (`clubKing`, "KROGKUNGEN", corks, money)
        behind his rope. A poodle to test. Its house song (`stureplan`)
        with a kick and clap together (`c`) in the kit. 129 samples,
        three checkpoints. The jumps (Svampen, the lounge, the roof, the
        balconies) and the bouncer checked in a simulation; the street,
        Kungsgatan and Svampen played on a virtual display.
  - [x] 11e3. Finnboda varv, 04.30 (2026-11-19, `src/levels/finnboda.js`,
        BANA 4 of world 2, 320 tiles, 240 s): the `dawn` backdrop (the
        city's under a sky paling through violet and red to yellow,
        `dawn_sky` drawn in code until batch 23), the quay's containers,
        the dock basin crossed on three hooks (moving platforms, in step,
        two tiles apart) and a crane's tower climbed by its ledges to its
        jib, the slipway and a rusting hull, the dark hall with ravers,
        dancers to test (`dancer`) and the commission's spotters' room
        hidden behind its gallery, the raid outside (the heart), and the
        rave commission's chief (`raveChief`, "RAVEKOMMISSIONENS CHEF",
        made up: binders, a jar of samples). A heron on the quay. Its
        song (`finnboda`): acid techno, a pulse bass squelching
        sixteenths, four bars of build before its loop. 132 samples,
        three checkpoints. The hooks, the crane, the slipway and the
        hall's planks and gallery simulated; the quay played on a
        virtual display, the rest looked over in the editor.
  - [x] 11e4. The year's report and the finish by world (2026-11-19):
        each world in `src/levels/index.js` has its report's heading and
        closing line and its finish's police vehicle (`vehicle`, for
        `finishCast`); world 2's report is "RAVEKOMMISSIONENS
        ÅRSRAPPORT 1997", closing "ENHETEN GÖRS PERMANENT.", and its
        finish parks a police van (`policeVan`, a 1990s piketbuss,
        drawn in `src/art/policevan.js` until batch 26), as does
        Finnboda varv's raid.
- [x] 11g. Four more levels (decided by the owner 2026-11-24): world 2
      grows to eight, played by the night's hours and the way across
      the city: BANA 1 Gamla stan (new, 23.00), 2 Slussen, 3
      Medborgarplatsen (new, 00.30), 4 Tunnelbanan (new, 01.00), 5
      Sergels torg, 6 Stureplan (02.00), 7 Polishuset at Kronoberg (new,
      03.00), 8 Finnboda varv (04.30). Each built as the others were: a
      boss of the system's own, citizens and an animal to test drawn in
      code until the factory delivers them, and a song of its own. In
      steps, each committed on its own:
  - [x] 11g1. Gamla stan, 23.00 (2026-11-24, `src/levels/gamlastan.js`,
        BANA 1 of world 2, 344 tiles, 260 s): Riddarholmen's quay and
        the church's brick tower climbed by its ledges (Svea hovrätt's
        sign, a bureaucrat, a swan), Riddarhusbron over the canal,
        Västerlånggatan's tall houses on their shops' ground floors with
        tourists to test (`tourist`), Stortorget up its steps with the
        well (the extra life) and Börshuset's roof, the dark lanes behind
        Tyska kyrkan under their arches, the steps of Mårten Trotzigs
        gränd, an old house on Österlånggatan with its cellar vault
        hidden (the heart past it, the jazz cellar's bouncer), and
        Skeppsbron's quay, where the head of customs waits
        (`customsChief`, "TULLCHEFEN", made up: declarations, a rubber
        glove). Its trad jazz shuffle (`gamlastan`). 128 samples, three
        checkpoints. A search over every walk and jump by the game's
        physics reaches the gate and touches every item and crate; the
        quay played headless. The HUD calls it "G:A STAN".
  - [x] 11g2. Medborgarplatsen and Götgatan, 00.30 (2026-11-24,
        `src/levels/medborgarplatsen.js`, BANA 3 of world 2, 348 tiles,
        260 s): up Götgatsbacken from Slussen in steps (police coffee
        over an awning, the first bar's queue), through a rock bar (a
        headbanger, a punk) or over its roof, Medborgarplatsen with the
        night bus queue to test (`nightBusRider`) and the extra life,
        Söderhallarna's unlit hall or its roof and skylights (the cold
        room hidden among the stalls), Björns trädgård in the dark
        (syringes in the grass, a canister on the knoll), Skånegatan (the
        heart), and before Medborgarhuset the city's licensing inspector
        who shuts the bars (`licensingInspector`,
        "TILLSTÅNDSINSPEKTÖREN", made up: the binder of regulations, a
        clipboard). A crow. Its Britpop (`medborgarplatsen`). 126
        samples, three checkpoints; the search reaches the gate and
        touches everything. The HUD calls it "MEDIS", as Stockholm does.
  - [x] 11g3. Tunnelbanan, 01.00, the last train north (2026-11-24,
        `src/levels/tunnelbanan.js`, BANA 4 of world 2, 344 tiles,
        260 s): down Medborgarplatsen's escalator into the ticket hall,
        the platform with buskers to test (`busker`), a mouse and the
        live track, the unlit tunnel where the last train (a moving
        platform) carries Blenke over a long stretch of live track, out
        of the rock to Slussen's station and over the bridge across
        Söderström, a train parked on it climbed (the extra life),
        Gamla stan's station under the open sky, the next bridge and
        down the escalator into T-Centralen's lower hall (the heart),
        and the head of the metro's guards (`guardChief`,
        "VÄKTARCHEFEN", made up: shouted orders, the guards' coffee).
        Its jungle (`tunnelbanan`). 125 samples, four checkpoints; the
        search, now riding moving platforms and escalators, reaches the
        gate and touches everything. The HUD calls it "T-BANAN".
  - [x] 11g4. Polishuset at Kronoberg, 03.00 (2026-11-24,
        `src/levels/kronoberg.js`, BANA 7 of world 2, 344 tiles, 260 s),
        where the commission took the young for their blood and urine
        tests: Kronobergsparken dark on its hill, in at the front desk
        over the duty officer's counter (police coffee), two floors of
        corridors with the evidence room hidden behind the upper one's
        unlit end, the waiting room of the brought-in to test
        (`detainee`, in a police blanket) and the police's own sniffer
        dog (the extra life), the sample room's shelves, the lift up its
        shaft to Kronobergshäktet's exercise yards on the roof (their
        bars to jump, the heart, a punk out for his hour), down the fire
        escape to the courtyard, and the police doctor (`policeDoctor`,
        "POLISLÄKAREN", made up: test tubes, a syringe held up). Its
        trip-hop (`kronoberg`). 130 samples, three checkpoints; the
        search, riding the lift, reaches the gate and touches
        everything.
- [ ] 11f. World 2 out of preview (`preview: true` off Nattstan in
      `src/levels/index.js`; until then a release leaves it out and it
      plays only on localhost and in `:latest`), the pages in
      `../narko-sites`, and a release when the owner
      says so. All its art is the factory's since 2026-11-27, and its
      streets have their neon signs, taxi, night bus, hot dog stands,
      tunnelbana signs and graffiti: ready for the owner's play-test.

## Balancing

- [ ] Balance the eight levels. The owner has played all of them through
      (2026-11-13) and begun balancing in the level editor; more is
      needed. `node tools/balance.js <id>` gives each level's numbers;
      exports land in `exports/` and are copied into `src/levels/`.

## Features

- [ ] Try the game on an iPhone when one is at hand: upright it should
      say VÄND TELEFONEN, and play once turned by hand (Android was
      tried on a Pixel 8, 2026-11-08).

## Art

Orders for the asset factory (`../../gameassetfactory`,
`games/blenkehusis`), which reads them here: each names what the game
draws in code meanwhile (in `src/art/`), the factory's model to draw from,
and the sizes and frames the game hangs it by, all in the master palette.
Once delivered, each is wired up as its kind before (into the sprite
lists in `src/sprites.js`) and its code deleted; the delivery test fails
until it is.

No orders are open: batches 23–32 (world 2's art, the small town's low
houses, the animals and the logo) and the night sheets of syringes, blue
panelling and the pipe were delivered and wired up on 2026-11-27, and
nothing is drawn in code in their place any more.
