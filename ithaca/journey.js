// The map, timeline, fleet ledger and character index all use this reading order.
// Label anchors in the 1020 × 655 chart, followed by landmark sprite column and row.
// Offset crowded labels from their coastal positions on the SVG routes.
const places = {
  troy: ['Troy', 925, 264, 4, 0],
  ismarus: ['Ismarus', 792, 161, 3, 0],
  lotus: ['Lotus-Eaters', 358, 535, 3, 2],
  cyclops: ['Cyclops’s Isle', 602, 433, 2, 2],
  aeolia: ['Aeolia', 355, 320, 1, 1],
  laestrygonians: ['Laestrygonians', 272, 188, 1, 0],
  aeaea: ['Circe’s Isle', 437, 132, 2, 0],
  underworld: ['Underworld', 103, 276, 0, 0],
  sirens: ['Sirens', 484, 253, 2, 1],
  strait: ['Scylla & Charybdis', 610, 301, 1, 2],
  thrinacia: ['Thrinacia', 465, 422, 0, 2],
  ogygia: ['Ogygia', 198, 389, 0, 1],
  pylos: ['Pylos & Sparta', 768, 470, 4, 1],
  scheria: ['Scheria', 633, 166, 3, 1],
  ithaca: ['Ithaca', 761, 333, 4, 2]
}

const chapters = [
  'The Lost Fleet',
  'Witches, Ghosts & Monsters',
  'A Son’s Search',
  'Back in Ithaca'
]

const books = [
  ['Book I', '1'], ['Book II', '2'], ['Book III', '3'], ['Book IV', '4'],
  ['Book V', '5'], ['Book VI', '6'], ['Book VII', '7'], ['Book VIII', '8'],
  ['Book IX', '9'], ['Book X', '10'], ['Book XI', '11'], ['Book XII', '12'],
  ['Book XIII', '13'], ['Book XIV', '14'], ['Book XV', '15'], ['Book XVI', '16'],
  ['Book XVII', '17'], ['Book XVIII', '18'], ['Book XIX', '19'], ['Book XX', '20'],
  ['Book XXI', '21'], ['Book XXII', '22'], ['Book XXIII', '23'], ['Book XXIV', '24']
]

const cast = {
  Odysseus: 'King of Ithaca and architect of the Wooden Horse. Enduring ten years at sea after ten at Troy, he relies on wit, disguise and sheer grit to reach home.',
  Penelope: 'Queen of Ithaca and Odysseus’s intellectual match. She stalls 108 suitors for three years with her weaving trick—and tests her returned husband with the secret of their rooted olive-tree bed.',
  Telemachus: 'Born just before Odysseus sailed for Troy, he grows from a helpless youth into a fearless prince who sails to Pylos and Sparta in search of his father.',
  Athena: 'Grey-eyed goddess of wisdom and Odysseus’s steadfast champion. She wins Zeus’s decree to free him from Ogygia, guides Telemachus, and seals peace on Ithaca.',
  Poseidon: 'Earth-shaker and lord of the sea. Enraged when Odysseus blinds his son Polyphemus, he vows the king will return late, alone, and on another man’s ship.',
  Zeus: 'King of Olympus who weighs human folly against fate. He strikes Odysseus’s last ship after Helios’s cattle are slain, yet decrees Odysseus’s eventual homecoming.',
  Hermes: 'Winged messenger of the gods. He hands Odysseus the magic moly herb against Circe’s spell and carries Zeus’s command that frees him from Calypso.',
  Helios: 'The all-seeing Sun God whose immortal herds graze on Thrinacia. When Odysseus’s starving crew slaughters them, Helios demands total ruin.',
  Ino: 'Once mortal, now the sea-goddess Leucothea. Rising from Poseidon’s tempest, she lends Odysseus her immortal veil so he can swim ashore at Scheria.',
  Polyphemus: 'Giant one-eyed Cyclops and son of Poseidon. Tricked by the name “Nobody” and blinded in his cave, he calls down his father’s devastating curse.',
  Aeolus: 'Keeper of the winds on his floating bronze-walled isle. He seals every storm wind inside an ox-hide bag—until the suspicious crew unties it within sight of Ithaca.',
  Circe: 'Radiant daughter of Helios and enchantress of Aeaea. Immune to her drug thanks to Hermes’s moly, Odysseus earns her trust, hospitality for a year, and counsel for the Underworld.',
  Tiresias: 'The blind Theban prophet in the Land of the Dead. He warns Odysseus never to harm Helios’s cattle and foretells his final inland walk carrying an oar.',
  Anticleia: 'Odysseus’s mother, whose ghost meets him at the blood pit. She reveals she died not of sickness, but of longing for her missing son.',
  Achilles: 'Greatest Greek hero of the Trojan War. From the shadowy Underworld he tells Odysseus he would rather toil as a landless serf alive than rule all the dead.',
  Sirens: 'Enchanting winged singers perched on bone-strewn sea cliffs. They lure sailors to ruin not merely with sweet melodies, but with the promise of all knowledge.',
  Scylla: 'Six-headed cliff monster across from the whirlpool Charybdis. Forced to choose between losing six men or his entire ship, Odysseus sails beneath her crag.',
  Calypso: 'Immortal nymph of remote Ogygia who shelters shipwrecked Odysseus for seven years. She offers him ageless immortality, yet he chooses mortal Penelope.',
  Menelaus: 'King of Sparta who welcomes Telemachus alongside Queen Helen. By wrestling the sea-god Proteus in Egypt, he learned Odysseus still lives on Ogygia.',
  Nausicaa: 'Poised princess of the Phaeacians who finds shipwrecked Odysseus by the river, clothes him, and guides him to her parents’ court.',
  Alcinous: 'Generous king of the Phaeacians on Scheria. Moved by Odysseus’s tears at Demodocus’s song, he grants the magic ship that carries him sleeping to Ithaca.',
  Demodocus: 'The blind bard of Scheria’s royal court. His songs of the Trojan War and the Wooden Horse move disguised Odysseus to weep and reveal his true name.',
  Eumaeus: 'Odysseus’s faithful swineherd in the uplands of Ithaca. Though humble, he upholds sacred hospitality, shelters the disguised king, and fights beside him in the hall.',
  Eurycleia: 'Odysseus’s aged childhood nurse who raised both father and son. Washing the beggar’s feet by firelight, she recognizes the boar-hunt scar on his thigh.',
  Argos: 'Odysseus’s faithful hunting hound, left neglected on straw for twenty years. Recognizing his master through his beggar rags, he wags his tail once and dies in peace.',
  Antinous: 'The boldest and cruellest of Penelope’s 108 suitors. He plots Telemachus’s sea ambush, hurls a footstool at the disguised king, and falls to Odysseus’s very first arrow.',
  Laertes: 'Odysseus’s frail, grieving father living in humble rags in his country orchard. Reunited after twenty years, he stands beside son and grandson to defend Ithaca.'
}

function artFile(id) {
  return id + '.webp?v=2'
}

const paintingDescriptions = {
  ismarus: 'Odysseus signals a retreat through the surf as mounted warriors charge down a poppy-covered ridge.',
  lotus: 'A sailor closes his eyes over a pink lotus while Odysseus drags another man toward the ships.',
  cyclops: 'A tiny Odysseus offers wine to the one-eyed giant crouched among sheep in a firelit cave.',
  winds: 'A white spiral of wind erupts from the opened bag while Odysseus sleeps on deck.',
  giants: 'A giant raises a boulder above the fleet trapped in a narrow turquoise harbor.',
  circe: 'Circe points her wand at Odysseus across a table surrounded by swine and flowering vines.',
  underworld: 'Odysseus reaches for the translucent figure of his mother as Tiresias watches over a crimson stream.',
  sirens: 'Three brightly winged Sirens swoop toward Odysseus, bound to the mast above his rowers.',
  scylla: 'Scylla strikes from the cliffs as a red-sailed ship skirts a vast whirlpool.',
  thrinacia: 'Lightning tears the last ship apart behind Odysseus as he clings to floating timber.',
  calypso: 'Hermes descends into a flowering grotto where Calypso watches Odysseus grieving by the sea.',
  shroud: 'By lamplight Penelope draws a gold thread from her weaving as the suitors feast behind her.',
  sparta: 'Menelaus tells Telemachus his story as a sea god and a lion take shape above the palace.',
  storm: 'Ino reaches down with a white veil toward Odysseus in the breaking waves.',
  scheria: 'Odysseus hides his tears as the bard plays and the wooden horse looms above the court.',
  mist: 'Athena parts the mist above a sunlit cove while Odysseus kneels beneath the olives.',
  reunion: 'Odysseus and Telemachus press their foreheads together outside the swineherd’s hut.',
  argos: 'The old hound raises his head from the straw as his disguised master hides a tear.',
  scar: 'Eurycleia looks up from the scar on the stranger’s knee as he signals for silence.',
  bow: 'The disguised king draws his bow in line with a row of iron axe rings.',
  hall: 'Odysseus and his son confront the suitors beneath Athena’s blazing shield as a golden cup falls.',
  bed: 'Penelope embraces Odysseus beneath the olive tree growing through their moonlit chamber.',
  orchard: 'Odysseus holds his elderly father’s hands beneath branches laden with fruit.',
  peace: 'Athena intervenes between opposing warriors as lightning strikes the ground.'
}

function episode(id, place, chapter, title, story, people, book, verses, detail, geoNote = '') {
  return {
    id, place, chapter, title, story,
    people: people.split(' '),
    book, verses, detail, geoNote,
    image: artFile(id), alt: paintingDescriptions[id]
  }
}

const journey = [
  // Act I — The Lost Fleet (Year 1 · Books IX–X)
  episode('ismarus', 'ismarus', 0, 'A raid at dawn',
    'Odysseus leaves Troy with twelve ships. At Ismarus his men raid the town, then stay to feast despite his orders to leave. The people who escaped return with help from inland. By the time the Greeks reach their ships, each crew has lost six men.',
    'Odysseus', 8, 'Book IX · 39–61', 'Year 1 · 12 Ships',
    'Real Aegean anchor: Ismarus lay on the southern coast of Thrace, just north across the sea from Troy.'),
  episode('lotus', 'lotus', 0, 'A taste of lotus',
    'A storm blows the fleet off course for nine days. When the scouts finally go ashore, their hosts offer them lotus flowers. One taste makes them forget why they ever wanted to go home. Odysseus has to drag his friends back and tie them under the rowing benches.',
    'Odysseus', 8, 'Book IX · 82–104', 'Year 1 · 12 Ships',
    'Mythic transition: after Cape Malea, Homer shifts into legendary seas—traditionally linked to Djerba off Tunisia.'),
  episode('cyclops', 'cyclops', 0, 'A man called Nobody',
    'Trapped in a cave, Odysseus gives the giant Polyphemus wine and says his name is Nobody. When the men blind him, he cries out that Nobody is hurting him. His neighbours go home. The Greeks escape beneath the sheep, but Odysseus shouts his real name. Now the giant can ask his father Poseidon for revenge.',
    'Odysseus Polyphemus Poseidon', 8, 'Book IX · 105–566', 'Year 1 · 12 Ships',
    'Traditional site: the fertile volcanic slopes of Mount Etna in eastern Sicily.'),
  episode('winds', 'aeolia', 0, 'The bag of winds',
    'Aeolus seals the storm winds in a leather bag and leaves a gentle breeze to carry the ships home. The men can already see fires on Ithaca when Odysseus falls asleep. Thinking the bag holds treasure, they open it. The winds blow them all the way back.',
    'Odysseus Aeolus', 9, 'Book X · 1–79', 'Year 1 · 12 Ships',
    'Traditional site: the volcanic Aeolian Islands (Lipari & Stromboli) north of Sicily.'),
  episode('giants', 'laestrygonians', 0, 'One ship escapes',
    'Eleven captains sail into a quiet harbour surrounded by cliffs. Odysseus ties his ship outside. From the rocks above, giants hurl boulders down on the crowded ships. Odysseus cuts his rope and orders his men to row. Theirs is the only ship to escape.',
    'Odysseus', 9, 'Book X · 80–132', 'Year 1 · 1 Ship Left',
    'Often omitted in films—this single afternoon destroys 11 of Odysseus’s 12 ships. Traditionally placed along northern Sardinia or Italy.'),

  // Act II — Witches, Ghosts & Monsters (Years 2–3 · Books X–XII)
  episode('circe', 'aeaea', 1, 'A spell at supper',
    'Circe welcomes the sailors with a meal, then turns them into pigs. Hermes gives Odysseus a plant that protects him from her magic. When her wand fails, he makes her promise to change his friends back. A year passes before the men remind him of home.',
    'Odysseus Circe Hermes', 9, 'Book X · 133–574', 'Year 2 · 1 Ship',
    'Traditional site: Monte Circeo on the western coast of Italy.'),
  episode('underworld', 'underworld', 1, 'Among the dead',
    'Odysseus pours an offering into a trench and the dead gather round. The prophet Tiresias warns him to leave the sun god’s cattle alone. Then Odysseus sees his mother. Only now does he learn she has died. Three times he tries to hold her, and three times she slips through his arms.',
    'Odysseus Tiresias Anticleia Achilles', 10, 'Book XI · 1–640', 'Year 3 · 1 Ship',
    'Mythic geography: the misty western edge of the world river Oceanus beyond the setting sun.'),
  episode('sirens', 'sirens', 1, 'Tied to the mast',
    'The Sirens promise to tell Odysseus everything that happened at Troy. He wants to hear them, so he gives the crew beeswax to block their ears and asks them to tie him to the mast. When he begs to be set free, the men follow his earlier orders and pull the ropes tighter.',
    'Odysseus Sirens Circe', 11, 'Book XII · 153–200', 'Year 3 · 1 Ship',
    'Traditional site: the rocky Sirenuse islets off the Bay of Naples and Capri.'),
  episode('scylla', 'strait', 1, 'Six men lost',
    'On one side of the strait, the whirlpool Charybdis can swallow the whole ship. On the other, Scylla waits in a cave. Odysseus steers close to her cliff to save the ship. He has his spear ready, but all six heads strike at once. Six men call his name as they are carried away.',
    'Odysseus Scylla', 11, 'Book XII · 201–259', 'Year 3 · 1 Ship',
    'Traditional site: the treacherous, current-swirled Strait of Messina between mainland Italy and Sicily.'),
  episode('thrinacia', 'thrinacia', 1, 'The sun god’s cattle',
    'For a month the wind keeps the crew on the island until the food runs out. While Odysseus sleeps, the men kill cattle sacred to Helios. Once they sail again, Zeus splits the ship with a thunderbolt. Only Odysseus survives, clinging to pieces of the wreck for nine days.',
    'Odysseus Helios Zeus', 11, 'Book XII · 260–453', 'Year 3 · 1 Survivor',
    'Traditional site: Sicily (ancient Thrinacia, the “three-cornered” island).'),

  // Act III — A Son’s Search (Years 3–10 · Books I–VIII)
  episode('calypso', 'ogygia', 2, 'Seven years with Calypso',
    'Calypso offers Odysseus a life with her in which he will never grow old. Still, he spends his days on the rocks looking out to sea, longing for Penelope. After seven years, Hermes arrives with an order from Zeus to let him go. Calypso gives him tools to build a raft.',
    'Odysseus Calypso Hermes Athena Zeus', 4, 'Books I & V', 'Years 3–10 · Ogygia',
    'Traditional site: Gozo (Malta) or the far western waters near the Pillars of Heracles.'),
  episode('shroud', 'ithaca', 2, 'Penelope’s secret',
    'At home, 108 men are eating their way through the family’s stores. Penelope promises to choose a husband when she finishes weaving a burial cloth for her father-in-law. Each night she undoes the day’s work by lamplight. The trick lasts three years, until a maid tells the suitors.',
    'Penelope Telemachus Athena Antinous', 0, 'Books I–II', 'Year 10 · Ithaca',
    'Real Ionian island: Ithaca sits off the western coast of mainland Greece.'),
  episode('sparta', 'pylos', 2, 'A son seeks news',
    'Telemachus slips away to ask his father’s old friends for news. He visits Nestor at Pylos, then Menelaus and Helen in Sparta. Menelaus has heard from the sea god Proteus that Odysseus is alive on Calypso’s island. Back home, the suitors send a ship to ambush Telemachus on his return.',
    'Telemachus Menelaus Athena Antinous', 3, 'Books III–IV', 'Year 10 · Peloponnese',
    'Real Peloponnese anchors: sandy Pylos and bronze-rich Sparta in southern Greece.'),
  episode('storm', 'scheria', 2, 'A veil in the storm',
    'After eighteen days at sea, Odysseus can finally see land. Then Poseidon smashes his raft. The sea goddess Ino lends him a veil to keep him afloat. After two days in the waves, he finds a river mouth where the water is calm enough to swim ashore.',
    'Odysseus Poseidon Ino', 4, 'Book V · 282–493', 'Year 10 · At Sea',
    'Open Ionian sea approaching Scheria—traditionally identified with Corfu.'),
  episode('scheria', 'scheria', 2, 'The song of Troy',
    'Princess Nausicaa directs the stranger to her father’s palace. When the blind singer Demodocus tells how the Greeks hid inside the wooden horse, Odysseus covers his face and weeps. King Alcinous asks his name. At last Odysseus tells his story, and his hosts give him a ship home.',
    'Odysseus Nausicaa Alcinous Demodocus Poseidon', 7, 'Books VI–VIII', 'Year 10 · Scheria',
    'Traditional site: Corfu (ancient Corcyra) in the northern Ionian Sea. In Homer’s poem, Acts I–II are told here in flashback.'),

  // Act IV — Back in Ithaca (Year 10 · Books XIII–XXIV)
  episode('mist', 'ithaca', 3, 'Home in the mist',
    'The sailors leave Odysseus asleep on the beach with his gifts. When he wakes, even the hills look unfamiliar. Athena lifts the mist and shows him the island he has spent ten years trying to reach. Then she makes him look like an old beggar so he can find out whom to trust.',
    'Odysseus Athena', 12, 'Book XIII · 187–440', 'Year 10 · Phorcys Cove',
    'Homeland reached: the northern harbor and sacred olive tree of Ithaca.'),
  episode('reunion', 'ithaca', 3, 'Father and son',
    'Eumaeus, the swineherd, shares his bread with a stranger who is really his king. Telemachus arrives at the hut after escaping the ambush. When the two are alone, Athena lifts the disguise. Telemachus was a baby when his father left. Now they hold each other and weep.',
    'Odysseus Telemachus Eumaeus Athena', 15, 'Books XIV–XVI', 'Year 10 · Uplands Hut',
    'The upland pastures of Ithaca above the royal harbor.'),
  episode('argos', 'ithaca', 3, 'Argos knows him',
    'An old dog lies on a heap outside the palace. At the sound of his master’s voice, Argos drops his ears and wags his tail. He is too weak to get up. Odysseus turns away to hide a tear, and Argos dies. Inside, Antinous throws a stool at the man he takes for a beggar.',
    'Odysseus Argos Eumaeus Antinous', 16, 'Books XVII–XVIII', 'Year 10 · Palace Gates',
    'The courtyard gates and threshold of Odysseus’s palace on Ithaca.'),
  episode('scar', 'ithaca', 3, 'The scar',
    'Penelope asks the old nurse Eurycleia to wash their guest’s feet. Her fingers find a scar above his knee. She remembers the boar hunt that left it there when Odysseus was a boy. His foot falls back into the basin, spilling the water. He begs her to keep his secret.',
    'Odysseus Penelope Eurycleia', 18, 'Book XIX · 317–507', 'Year 10 · Royal Hearth',
    'The inner hearth chamber of the palace on the eve of the contest.'),
  episode('bow', 'ithaca', 3, 'The bow and the axes',
    'Penelope will marry the man who can string Odysseus’s bow and shoot an arrow through twelve axe heads in a row. None of the suitors can even string it. The beggar asks for a turn. He plucks the string, listens to its note and sends one arrow straight through all twelve.',
    'Odysseus Penelope Telemachus Antinous', 20, 'Books XX–XXI', 'Year 10 · Great Hall',
    'The Great Hall (megaron) of Odysseus’s palace.'),
  episode('hall', 'ithaca', 3, 'The doors are shut',
    'The next arrow strikes Antinous as he lifts his cup. The suitors think it was an accident until the beggar tells them his name. Eumaeus has secured the doors, and Telemachus brings weapons for his father and their allies. With Athena’s help, they kill the suitors.',
    'Odysseus Telemachus Eumaeus Athena Antinous', 21, 'Book XXII · 1–501', 'Year 10 · Great Hall',
    'The decisive battle inside the bolted Great Hall of Ithaca.'),
  episode('bed', 'ithaca', 3, 'A bed that cannot move',
    'Penelope still needs proof. She asks the nurse to move their bed out of the room. Odysseus protests that he built it around a living olive tree. Moving it would mean cutting through the trunk. That is the secret Penelope has been waiting to hear. She runs into his arms.',
    'Odysseus Penelope Eurycleia', 22, 'Book XXIII · 166–240', 'Year 10 · Bedchamber',
    'The royal bedchamber built around the living olive tree at the heart of the palace.'),
  episode('orchard', 'ithaca', 3, 'The orchard',
    'Odysseus finds his father Laertes working alone among the vines. The old man asks for proof that this is really his son. Odysseus shows him his scar, then recalls the trees his father gave him as a boy. He can still count them all, right down to the thirteen pear trees.',
    'Odysseus Laertes Telemachus', 23, 'Book XXIV · 205–360', 'Year 10 · Country Estate',
    'Laertes’s terraced hillside orchard in the countryside of Ithaca.'),
  episode('peace', 'ithaca', 3, 'Athena calls for peace',
    'The suitors’ families march out to avenge their dead. Laertes, Odysseus and Telemachus stand together, and Laertes kills the father of Antinous. A thunderbolt from Zeus stops the fighting. Athena makes both sides swear to keep the peace. Now Odysseus can stay home.',
    'Odysseus Athena Zeus Laertes Telemachus', 23, 'Book XXIV · 413–548', 'Year 10 · Fields of Ithaca',
    'Book XXIV—routinely omitted in films—completes Homer’s epic by replacing vengeance with lawful peace.')
]

// Contextual notes highlighting mythic geography or major Homeric arcs films commonly omit.
const traditions = {
  lotus: ['Once storms blow Odysseus south of Cape Malea, Homer shifts from known Aegean shores into mythic waters. Ancient geographers linked the Lotus-Eaters to Djerba off Tunisia.', 'Homer · Book IX (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=9'],
  giants: ['Most screen adaptations skip the Laestrygonians, yet this brief encounter in Book X is how Odysseus loses eleven of his twelve ships—leaving a single crew for the rest of the voyage.', 'Homer · Book X (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=10'],
  underworld: ['In Book XI (the Nekyia), Odysseus does not descend beneath the earth—he sails to the shadowy western rim of Oceanus and summons the dead with a blood offering.', 'Homer · Book XI (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=11'],
  scylla: ['Ancient Greek travelers identified Scylla’s cliff and Charybdis’s whirlpool with the narrow, turbulent Strait of Messina between Sicily and mainland Italy.', 'Homer · Book XII (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=12'],
  sparta: ['Books I–IV—known as the Telemachy—follow Telemachus’s coming-of-age journey to Pylos and Sparta while the suitors plot his ambush at sea.', 'Homer · Book IV (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=4'],
  scheria: ['In Homer’s original sequence, Books IX–XII (Acts I–II here) are recounted in flashback by Odysseus himself during this banquet at Alcinous’s court.', 'Homer · Book VIII (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=8'],
  orchard: ['Book XXIV is almost always cut from film adaptations, yet Homer closes with Odysseus honoring his grieving father Laertes before restoring peace.', 'Homer · Book XXIV (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=24'],
  peace: ['Athena halts the blood-feud with Zeus’s thunderbolt—echoing the Odyssey’s deepest theme that lawful peace must outlast cycles of revenge.', 'Homer · Book XXIV (Perseus)', 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136:book=24']
}

const sceneNames = {
  ismarus: 'cicones thrace troy raid departure twelve ships',
  lotus: 'lotus eaters flower forgetting cape malea djerba',
  cyclops: 'polyphemus outis nobody giant eye sheep rams poseidon curse',
  winds: 'aeolus bag of winds hurricane watchfires ithaca',
  giants: 'laestrygonians cannibals eleven ships destroyed boulders harbor',
  circe: 'aeaea witch sorceress pigs swine moly herb hermes one year',
  underworld: 'hades nekyia tiresias anticleia mother achilles agamemnon ghosts',
  sirens: 'song beeswax mast ropes cliffs bird women',
  scylla: 'charybdis whirlpool six heads strait messina monster',
  thrinacia: 'helios sun god cattle thunderbolt zeus last ship destroyed',
  calypso: 'ogygia seven years immortality nymph hermes raft',
  shroud: 'penelope loom weaving suitors 108 antinous telemachus athena',
  sparta: 'telemachy pylos nestor menelaus helen proteus ambush',
  storm: 'poseidon raft shipwreck ino leucothea immortal veil',
  scheria: 'phaeacians nausicaa alcinous arete demodocus blind bard wooden horse',
  mist: 'phorcys cove beggar disguise athena fog arrival',
  reunion: 'eumaeus swineherd hut telemachus father son',
  argos: 'dog hound loyal gate footstool antinous irus melanthius',
  scar: 'eurycleia nurse boar hunt thigh foot washing basin hearth',
  bow: 'contest twelve axes arrow string horn bow',
  hall: 'slaughter suitors battle aegis sulfur megaron',
  bed: 'olive tree root test penelope marriage bedchamber',
  orchard: 'laertes father pear apple fig trees estate',
  peace: 'thunderbolt athena zeus blood feud treaty book 24'
}
