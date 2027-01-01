// The map, timeline, fleet ledger and character index all use this reading order.
// Coordinates map directly onto mediterranean.webp in its 1100 x 550 SVG space.
const places = {
  troy: ['Troy', 924, 178],
  ismarus: ['Ismarus', 822, 138],
  lotus: ['Lotus-Eaters', 415, 470],
  cyclops: ['Cyclops’s Isle', 364, 315],
  aeolia: ['Aeolia', 342, 264],
  laestrygonians: ['Laestrygonians', 242, 92],
  aeaea: ['Circe’s Isle', 338, 174],
  underworld: ['Underworld', 82, 88],
  sirens: ['Sirens', 392, 224],
  strait: ['Scylla & Charybdis', 298, 250],
  thrinacia: ['Thrinacia', 282, 315],
  ogygia: ['Ogygia', 118, 198],
  pylos: ['Pylos & Sparta', 692, 336],
  scheria: ['Scheria', 565, 198],
  ithaca: ['Ithaca', 522, 315]
}

const chapters = [
  'The Shattered Fleet',
  'Witches, Ghosts & Monsters',
  'Captivity & The Son’s Search',
  'The Reckoning at Ithaca'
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
  // Act I — The Shattered Fleet (Year 1 · Books IX–X)
  episode('ismarus', 'ismarus', 0, 'The raid at Ismarus',
    'Fresh from the ashes of Troy with twelve black-prowed ships, Odysseus’s crew raids the Thracian shore of the Cicones. Ignoring his order to leave swiftly, the men linger over wine until Cicone reinforcements sweep down at dawn—killing six warriors from every ship.',
    'Odysseus', 8, 'Book IX · 39–61', 'Year 1 · 12 Ships',
    'Real Aegean anchor: Ismarus lay on the southern coast of Thrace, just north across the sea from Troy.'),
  episode('lotus', 'lotus', 0, 'The honeyed oblivion',
    'Fierce north winds off Cape Malea hurl the fleet off the known map for nine days. Ashore among the gentle Lotus-Eaters, scouts taste the honey-sweet blossom and instantly forget Ithaca. Odysseus binds his weeping men beneath the rowing benches and pulls for open water.',
    'Odysseus', 8, 'Book IX · 82–104', 'Year 1 · 12 Ships',
    'Mythic transition: after Cape Malea, Homer shifts into legendary seas—traditionally linked to Djerba off Tunisia.'),
  episode('cyclops', 'cyclops', 0, 'The cave of “Nobody”',
    'Trapped inside a cliff cave by Poseidon’s giant one-eyed son Polyphemus, Odysseus plies him with strong wine, gives his name as “Outis” (Nobody), blinds him with a heated olive stake, and escapes tied under rams. Yet boasting his true name from the sea seals Poseidon’s wrath.',
    'Odysseus Polyphemus Poseidon', 8, 'Book IX · 105–566', 'Year 1 · 12 Ships',
    'Traditional site: the fertile volcanic slopes of Mount Etna in eastern Sicily.'),
  episode('winds', 'aeolia', 0, 'The bag of winds',
    'Aeolus, keeper of the winds, binds every gale inside an ox-hide bag so a gentle west breeze speeds the fleet home. Ten days later, Ithaca’s watchfires gleam on the horizon. Exhausted, Odysseus sleeps; convinced the bag hides gold, his crew unties it—and hurricanes blow them back across the sea.',
    'Odysseus Aeolus', 9, 'Book X · 1–79', 'Year 1 · 12 Ships',
    'Traditional site: the volcanic Aeolian Islands (Lipari & Stromboli) north of Sicily.'),
  episode('giants', 'laestrygonians', 0, 'Harbor of the giants',
    'Eleven ships sail deep into a calm cliff-ringed harbor of the giant cannibal Laestrygonians; cautious Odysseus moors outside. From towering crags the giants hurl boulders like rain, shattering eleven hulls and spearing the men. Slashing his stern rope, Odysseus escapes with a single ship.',
    'Odysseus', 9, 'Book X · 80–132', 'Year 1 · 1 Ship Left',
    'Often omitted in films—this single afternoon destroys 11 of Odysseus’s 12 ships. Traditionally placed along northern Sardinia or Italy.'),

  // Act II — Witches, Ghosts & Monsters (Years 2–3 · Books X–XII)
  episode('circe', 'aeaea', 1, 'The sorceress of Aeaea',
    'On wooded Aeaea, the radiant enchantress Circe drugs Odysseus’s scouts and transforms them into swine. Armed with the black-rooted, white-blossomed moly herb from Hermes, Odysseus resists her wand, forces her oath to restore his crew, and stays a full year while learning he must question the dead.',
    'Odysseus Circe Hermes', 9, 'Book X · 133–574', 'Year 2 · 1 Ship',
    'Traditional site: Monte Circeo on the western coast of Italy.'),
  episode('underworld', 'underworld', 1, 'The river of blood',
    'At the misty edge of Ocean, Odysseus pours libations into a trench to summon the dead. Blind prophet Tiresias warns him never to harm Helios’s cattle. Three times Odysseus tries to hug his dead mother Anticleia, while Achilles whispers he would rather be a living serf than king of all shades.',
    'Odysseus Tiresias Anticleia Achilles', 10, 'Book XI · 1–640', 'Year 3 · 1 Ship',
    'Mythic geography: the misty western edge of the world river Oceanus beyond the setting sun.'),
  episode('sirens', 'sirens', 1, 'Lashed to the mast',
    'Heeding Circe’s warning, Odysseus softens beeswax in the sun to plug his crew’s ears and orders them to lash him upright to the mast. As the galley glides past bone-strewn cliffs, the winged Sirens sing of Troy and promise all knowledge—while his loyal oarsmen bind him tighter and row on.',
    'Odysseus Sirens Circe', 11, 'Book XII · 153–200', 'Year 3 · 1 Ship',
    'Traditional site: the rocky Sirenuse islets off the Bay of Naples and Capri.'),
  episode('scylla', 'strait', 1, 'The six-headed strait',
    'Between the roaring whirlpool Charybdis—which swallows whole ships—and the cliff-monster Scylla, Odysseus makes a commander’s impossible choice. Steering hard under the cliff, he arms himself in vain as six serpentine heads strike down and snatch six screaming oarsmen from the deck.',
    'Odysseus Scylla', 11, 'Book XII · 201–259', 'Year 3 · 1 Ship',
    'Traditional site: the treacherous, current-swirled Strait of Messina between mainland Italy and Sicily.'),
  episode('thrinacia', 'thrinacia', 1, 'The cattle of the sun',
    'Trapped for a month on Helios’s island by south gales, the starving crew breaks its oath while Odysseus prays inland and slaughters the Sun God’s sacred cattle. Out at sea, Zeus answers Helios with a blinding thunderbolt that splits the final ship. Odysseus alone clings to timber and drifts nine days.',
    'Odysseus Helios Zeus', 11, 'Book XII · 260–453', 'Year 3 · 1 Survivor',
    'Traditional site: Sicily (ancient Thrinacia, the “three-cornered” island).'),

  // Act III — Captivity & The Son’s Search (Years 3–10 · Books I–VIII)
  episode('calypso', 'ogygia', 2, 'Seven years of immortality',
    'Washed half-drowned onto remote Ogygia, Odysseus spends seven long years with the sea-nymph Calypso. Though she loves him and promises ageless immortality, he weeps daily on the rocks for mortal Penelope—until Athena wins Zeus’s decree and Hermes commands Calypso to let him build a raft.',
    'Odysseus Calypso Hermes Athena Zeus', 4, 'Books I & V', 'Years 3–10 · Ogygia',
    'Traditional site: Gozo (Malta) or the far western waters near the Pillars of Heracles.'),
  episode('shroud', 'ithaca', 2, 'The house of 108 suitors',
    'Meanwhile on Ithaca, 108 arrogant nobles led by Antinous feast on Odysseus’s flocks while pressuring Penelope to remarry. For three years she outwits them by weaving Laertes’s funeral shroud by day and unraveling it by torchlight—until a maid betrays her, and disguised Athena awakens young Telemachus.',
    'Penelope Telemachus Athena Antinous', 0, 'Books I–II', 'Year 10 · Ithaca',
    'Real Ionian island: Ithaca sits off the western coast of mainland Greece.'),
  episode('sparta', 'pylos', 2, 'In search of a father',
    'Slipping away by night, Telemachus sails to old King Nestor at Pylos and to Menelaus and Helen in Sparta. Menelaus reveals how he wrestled the shape-shifting sea-god Proteus to learn Odysseus still lives on Ogygia—even as the suitors station a hidden warship to murder Telemachus on his voyage home.',
    'Telemachus Menelaus Athena Antinous', 3, 'Books III–IV', 'Year 10 · Peloponnese',
    'Real Peloponnese anchors: sandy Pylos and bronze-rich Sparta in southern Greece.'),
  episode('storm', 'scheria', 2, 'Poseidon’s storm & Ino’s veil',
    'Eighteen days out from Ogygia, Poseidon spots Odysseus’s handmade raft and raises a mountain of black water that smashes it to splinters. Rising from the spray like a sea-bird, the goddess Ino lends him her immortal veil; swimming two relentless days, he drags himself onto the river mouth of Scheria.',
    'Odysseus Poseidon Ino', 4, 'Book V · 282–493', 'Year 10 · At Sea',
    'Open Ionian sea approaching Scheria—traditionally identified with Corfu.'),
  episode('scheria', 'scheria', 2, 'The bard who made him weep',
    'Guided by Princess Nausicaa into the golden court of King Alcinous, the ragged stranger hides his face and weeps when blind bard Demodocus sings of the Wooden Horse. Revealing his true name, Odysseus recounts his ten years at sea—and the Phaeacians speed him sleeping homeward, before Poseidon turns their returning ship to stone.',
    'Odysseus Nausicaa Alcinous Demodocus Poseidon', 7, 'Books VI–VIII', 'Year 10 · Scheria',
    'Traditional site: Corfu (ancient Corcyra) in the northern Ionian Sea. In Homer’s poem, Acts I–II are told here in flashback.'),

  // Act IV — The Reckoning at Ithaca (Year 10 · Books XIII–XXIV)
  episode('mist', 'ithaca', 3, 'Waking in the mist',
    'Laid ashore at Phorcys Cove while asleep, Odysseus wakes unable to recognize his own hills through Athena’s silver fog. Dropping her shepherd disguise, Athena parts the mist, hides his Phaeacian treasure in a sacred cave, and transforms him into a wrinkled beggar so he can test who stayed faithful.',
    'Odysseus Athena', 12, 'Book XIII · 187–440', 'Year 10 · Phorcys Cove',
    'Homeland reached: the northern harbor and sacred olive tree of Ithaca.'),
  episode('reunion', 'ithaca', 3, 'The swineherd & the son',
    'In the upland hills, faithful swineherd Eumaeus welcomes the ragged stranger with warm bread and quiet loyalty. Guided past the suitors’ naval ambush by Athena, Telemachus reaches the hut. Athena briefly restores Odysseus’s true stature, and father and son weep in each other’s arms before planning the reckoning.',
    'Odysseus Telemachus Eumaeus Athena', 15, 'Books XIV–XVI', 'Year 10 · Uplands Hut',
    'The upland pastures of Ithaca above the royal harbor.'),
  episode('argos', 'ithaca', 3, 'Argos & the insults of the hall',
    'At the palace gates, one soul pierces Athena’s disguise instantly: twenty-year-old hound Argos, neglected on a heap of straw. Too weak to stand, he drops his ears, wags his tail once, and dies as Odysseus hides a tear. Inside, Antinous mocks the beggar and hurls a heavy footstool at his shoulder.',
    'Odysseus Argos Eumaeus Antinous', 16, 'Books XVII–XVIII', 'Year 10 · Palace Gates',
    'The courtyard gates and threshold of Odysseus’s palace on Ithaca.'),
  episode('scar', 'ithaca', 3, 'The scar & the fireside',
    'By night beside the hearth, disguised Odysseus speaks cautiously with Penelope, who resolves to set tomorrow’s contest of the bow. As aged nurse Eurycleia washes the beggar’s feet in a bronze basin, her fingers trace the boyhood boar-hunt scar above his knee—and Odysseus silences her cry to guard his secret.',
    'Odysseus Penelope Eurycleia', 18, 'Book XIX · 317–507', 'Year 10 · Royal Hearth',
    'The inner hearth chamber of the palace on the eve of the contest.'),
  episode('bow', 'ithaca', 3, 'The great bow & twelve axes',
    'Penelope fetches Odysseus’s massive horn bow and vows to marry whoever strings it and shoots clean through twelve aligned iron axe rings. Every prince strains and fails. Over the suitors’ jeers, the old beggar lifts the bow, tests its sinew like a master harper, and sends one arrow singing through all twelve rings.',
    'Odysseus Penelope Telemachus Antinous', 20, 'Books XX–XXI', 'Year 10 · Great Hall',
    'The Great Hall (megaron) of Odysseus’s palace.'),
  episode('hall', 'ithaca', 3, 'Blood in the Great Hall',
    'Casting off his rags on the high threshold, Odysseus sends his next arrow through Antinous’s throat and declares the house his own. With exits bolted by Eumaeus, spears brought by Telemachus, and Athena’s flashing Aegis terrifying the hall from the rafters, all 108 suitors fall and the palace is purged with sulfur.',
    'Odysseus Telemachus Eumaeus Athena Antinous', 21, 'Book XXII · 1–501', 'Year 10 · Great Hall',
    'The decisive battle inside the bolted Great Hall of Ithaca.'),
  episode('bed', 'ithaca', 3, 'The rooted olive tree',
    'Fearful of a god’s deception after twenty years, Penelope remains guarded even after the hall is cleansed. To test him, she casually orders Eurycleia to move their marriage bed outside. Odysseus erupts—no mortal could move it, for he built their chamber around a living, rooted olive tree—and Penelope collapses into his arms.',
    'Odysseus Penelope Eurycleia', 22, 'Book XXIII · 166–240', 'Year 10 · Bedchamber',
    'The royal bedchamber built around the living olive tree at the heart of the palace.'),
  episode('orchard', 'ithaca', 3, 'The orchard of Laertes',
    'Walking out to the terraced country estate, Odysseus finds his broken old father Laertes digging around vines in patched rags. Moved to tears, he proves who he is by showing his scar and naming the exact thirteen pear trees, ten apple trees, and forty fig trees Laertes promised him as a boy.',
    'Odysseus Laertes Telemachus', 23, 'Book XXIV · 205–360', 'Year 10 · Country Estate',
    'Laertes’s terraced hillside orchard in the countryside of Ithaca.'),
  episode('peace', 'ithaca', 3, 'The thunderbolt of peace',
    'Grieving kinsmen of the slain suitors march out for blood vengeance. Three generations—Odysseus, Telemachus, and newly invigorated Laertes—stand shoulder to shoulder until old Laertes strikes down Antinous’s father. Before civil war consumes the island, Athena splits the sky with Zeus’s thunderbolt and binds Ithaca in an oath of peace.',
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
