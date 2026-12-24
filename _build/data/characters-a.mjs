// Characters of A Song of Ice and Fire — Part I: Starks, Targaryens, Lannisters and Baratheons.

export const charactersA = [
  // ───────────────────────────── HOUSE STARK ─────────────────────────────
  {
    slug: 'eddard-stark', name: 'Eddard Stark', epithet: '“Ned” — Lord of Winterfell, Hand of the King', category: 'Stark', house: 'house-stark',
    born: '263 AC', died: '299 AC, executed at the Great Sept of Baelor', titles: 'Lord of Winterfell, Warden of the North, Hand of the King, Protector of the Realm', aliases: 'Ned, The Quiet Wolf',
    allegiance: '[[house-stark|House Stark]]', books: 'A Game of Thrones (POV)',
    quote: { text: 'When the snows fall and the white winds blow, the lone wolf dies, but the pack survives.', src: 'Eddard Stark' },
    summary: 'The honourable Lord of Winterfell, who helped overthrow the Targaryens and then tried to rule the Seven Kingdoms with decency as Robert’s Hand. His mercy and his honesty were his undoing.',
    sections: [
      { h: 'The Quiet Wolf', p: [
        'Eddard Stark was the second son of Lord Rickard Stark. He was fostered at the Eyrie with [[robert-baratheon|Robert Baratheon]] under Jon Arryn, and was never meant to rule. The murders of his father and brother by the Mad King left him Lord of Winterfell and heir to his brother Brandon’s betrothal to [[catelyn-stark|Catelyn Tully]]. He joined Robert’s rebellion, married Catelyn at Riverrun, and found his sister [[lyanna-stark|Lyanna]] dying at the Tower of Joy. He returned north with her bones and a bastard son, [[jon-snow|Jon Snow]], and never spoke of the boy’s mother.',
        'Ned ruled the North for fifteen years with a stern fairness that became a legend. He kept the old gods, taught his children that the man who passes the sentence should swing the sword, and tried to protect them from the southern poison he knew too well. The deaths of Jon Arryn and the arrival of King Robert dragged him south.',
      ]},
      { h: 'Hand of the King', p: [
        'As Hand of the King, Ned investigated Jon Arryn’s death and uncovered the truth: [[cersei-lannister|Cersei]]’s children by Robert were fathered by her brother [[jaime-lannister|Jaime]]. When Robert died, Ned refused to let Cersei’s son take the throne and tried to secure the succession for [[stannis-baratheon|Stannis]] — but [[petyr-baelish|Petyr Baelish]] betrayed him, the gold cloaks turned their blades, and Ned was thrown into the black cells of the Red Keep.',
        'He confessed to treason to save his daughters, expecting exile to the Wall. [[joffrey-baratheon|Joffrey]] had other plans. Ned was led before the Great Sept of Baelor and beheaded by Ser Ilyn Payne with his own sword, Ice, as Arya watched and Sansa screamed. The North has not forgotten, and the wars that followed grew from his death.',
      ]},
    ],
    related: ['house-stark', 'catelyn-stark', 'jon-snow', 'robert-baratheon', 'petyr-baelish', 'winterfell'],
  },
  {
    slug: 'catelyn-stark', name: 'Catelyn Stark', epithet: 'Lady of Winterfell, née Tully', category: 'Stark', house: 'house-tully',
    born: '264 AC', died: '299 AC at the Red Wedding; returned as Lady Stoneheart', titles: 'Lady of Winterfell', aliases: 'Cat, Lady Stoneheart',
    allegiance: '[[house-tully|House Tully]], [[house-stark|House Stark]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords (POV)',
    summary: 'The eldest daughter of Hoster Tully, mother of Robb, Sansa, Arya, Bran and Rickon, and the fierce heart of House Stark. Her love for her children drove her from Riverrun to the Wall, and her murder at the Red Wedding birthed a vengeful spectre.',
    sections: [
      { h: 'The heart of Winterfell', p: [
        'Catelyn was raised at [[riverrun|Riverrun]] with her sister Lysa and brother [[edmure-tully|Edmure]]. Betrothed first to Brandon Stark and then, after Brandon’s death at the hands of [[aerys-ii-targaryen|Aerys II]], married to his younger brother [[eddard-stark|Eddard]]. She came north to a cold castle and a silent stranger, and won his love through duty. She kept the Seven and the godswood alike, and for fifteen years Winterfell was her world.',
        'Her sharp anger and fierce loyalty made her a canny political voice. She arrested [[tyrion-lannister|Tyrion Lannister]] on the kingsroad on the strength of Littlefinger’s lie about the dagger, she raced to the Vale to learn the truth, she was the only one to hear [[renly-baratheon|Renly]] and [[stannis-baratheon|Stannis]] out, and she freed [[jaime-lannister|Jaime Lannister]] with [[brienne-of-tarth|Brienne]] in a desperate bid to get her daughters back.',
      ]},
      { h: 'Lady Stoneheart', p: [
        'Catelyn was cut down at the Red Wedding beneath the guest right her own family had promised the [[house-frey|Freys]]. Her body was thrown into the Green Fork, but [[brienne-of-tarth|Brienne]] and the brotherhood’s priest found her, and Thoros of Myr’s last kiss — given at the cost of Beric Dondarrion’s own life — raised her as **Lady Stoneheart**.',
        'Scarred and unable to speak, with a wound at her throat and a terrible hatred in her heart, Stoneheart leads the remnants of the Brotherhood Without Banners in a campaign of vengeance against the Freys and their Lannister masters. She hangs them from the banks of the rivers and shows them the same courtesy they showed her family. When Brienne and [[jaime-lannister|Jaime]] fall into her hands, she offers Brienne a choice of sword or noose.',
      ]},
    ],
    related: ['house-tully', 'house-stark', 'robb-stark', 'eddard-stark', 'brienne-of-tarth', 'house-frey'],
  },
  {
    slug: 'robb-stark', name: 'Robb Stark', epithet: 'The Young Wolf, King in the North', category: 'Stark', house: 'house-stark',
    born: '283 AC', died: '299 AC at the Red Wedding', titles: 'King in the North, Lord of Winterfell', aliases: 'The Young Wolf, The King Who Lost the North',
    allegiance: '[[house-stark|House Stark]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords',
    summary: 'The eldest son of Ned and Catelyn, a boy king who won every battle he fought and lost his crown and life to a broken betrothal and the treachery of his own bannermen.',
    sections: [
      { h: 'The King in the North', p: [
        'Robb was fourteen when his father rode south and fifteen when Ned was executed. His bannermen marched on [[kings-landing|King’s Landing]] to rescue Ned, but the riverlords’ war and Ned’s death changed everything. At the Twins he bargained with the aging, bitter [[house-frey|Walder Frey]] for passage across the Green Fork, promising to wed one of his daughters. In a great hall at Riverrun, the northern lords raised their swords and hailed the boy as **King in the North**, and the riverlords followed.',
        'Robb proved a prodigy. Advised by his mother and the Blackfish, he destroyed [[jaime-lannister|Jaime Lannister]]’s host at the Whispering Wood, captured the Kingslayer, lifted the siege of Riverrun, and outmanoeuvred [[tywin-lannister|Tywin Lannister]] in the west. His direwolf, Grey Wind, was a terror in battle, and for a time the Young Wolf looked unstoppable. But he sent [[theon-greyjoy|Theon]] to Pyke, and Theon took Winterfell; he broke his word to Walder Frey for the sake of Jeyne Westerling’s honor; and he executed Rickard Karstark, losing half his cavalry and a great deal of support.',
      ]},
      { h: 'The Red Wedding', p: [
        'Desperate for allies, Robb accepted Lord Walder’s invitation to mend the breach at the Twins, where his uncle [[edmure-tully|Edmure]] was to marry Roslin Frey. At the wedding feast the musicians began to play *The Rains of Castamere*, and [[roose-bolton|Roose Bolton]] drove his dagger into Robb’s heart. Grey Wind was shot with crossbows in the yard; the northern host was butchered as it feasted. Catelyn, watching her son die, was killed in turn.',
        'Robb was sixteen. His head was cut off and sewn onto Grey Wind’s body in a grotesque mockery, and the north was handed to the Boltons and the Freys. But the boy’s cause did not die with him; the North remembers that the Young Wolf never lost a battle, and it remembers who made him lose the war.',
      ]},
    ],
    related: ['house-stark', 'catelyn-stark', 'house-frey', 'house-bolton', 'theon-greyjoy', 'war-of-the-five-kings'],
  },
  {
    slug: 'sansa-stark', name: 'Sansa Stark', epithet: 'Little Bird, Alayne Stone', category: 'Stark', house: 'house-stark',
    born: '286 AC', aliases: 'Alayne Stone, Little Bird', titles: 'Princess of Winterfell (claimant), Lady of Winterfell (claimant)',
    allegiance: '[[house-stark|House Stark]], [[house-arryn|House Arryn]] (as Alayne)', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows (POV)',
    quote: { text: 'My skin has turned to porcelain, to ivory, to steel.', src: 'Sansa Stark, A Storm of Swords' },
    summary: 'A girl who dreamed of knights and songs, held hostage by the Lannisters through the worst of the war, and remade under Petyr Baelish’s protection as the quiet schemer Alayne Stone in the Vale.',
    sections: [
      { h: 'The little bird', p: [
        'Sansa was the picture of a southern lady: auburn-haired, courteous, skilled at needlework and eager for the songs of chivalry. She loved [[joffrey-baratheon|Joffrey]], who was made for her, and she disliked the cold honesty of the North. When her father was arrested she ran to [[cersei-lannister|Cersei]] and told her everything she knew, a mistake that haunted her; she was made a hostage in the Red Keep, beaten in the yard before the court, and forced to watch her father’s head on a spike.',
        'Her betrothal to Joffrey was broken when the [[house-tyrell|Tyrells]] came and the boy-king took [[margaery-tyrell|Margaery]] instead. After the Battle of the Blackwater, Sansa’s life was a series of small nurses — Dontos the fool, the [[sandor-clegane|Hound]], who offered to take her away the night of the battle, and Shae the maid. She was married to [[tyrion-lannister|Tyrion Lannister]] as a Lannister claim on the North, though he refused to touch her, and she escaped with him to the trial of [[joffrey-baratheon|Joffrey]]’s death.',
      ]},
      { h: 'Alayne Stone', p: [
        'At the Purple Wedding Joffrey died choking on poisoned wine, and Sansa fled the city with the help of Ser Dontos and [[petyr-baelish|Petyr Baelish]], who had arranged the king’s murder with [[olenna-tyrell|Olenna Tyrell]]. Petyr took her to the Fingers and then to the Eyrie, calling her his bastard daughter **Alayne Stone**. There she watched her aunt Lysa Arryn accuse Petyr and be pushed to her death through the Moon Door.',
        'In the Vale Sansa learned the game of courtesies with Petyr’s lessons and found herself a new future: he plans to wed her to Harrold Hardyng, the sickly Lord Robert’s heir, and unveil her as Sansa Stark when the time is right. Sansa has grown from a bird in a cage into a quiet, canny young woman who remembers every kindness and every betrayal, and who has begun to lie as well as anyone about her.',
      ]},
    ],
    related: ['house-stark', 'petyr-baelish', 'the-eyrie', 'joffrey-baratheon', 'tyrion-lannister', 'house-arryn'],
  },
  {
    slug: 'arya-stark', name: 'Arya Stark', epithet: 'Arya Underfoot, Cat of the Canals', category: 'Stark', house: 'house-stark',
    born: '289 AC', aliases: 'Arry, Weasel, Nan, Cat of the Canals, The Blind Girl', titles: 'Princess of Winterfell (claimant)',
    allegiance: '[[house-stark|House Stark]]; apprentice of the Faceless Men', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows (POV)',
    quote: { text: 'Fear cuts deeper than swords.', src: 'Arya Stark' },
    summary: 'The wild, sharp-tongued younger daughter of Ned Stark, who escaped the massacre of her family and travelled the ruined riverlands disguised as a boy before sailing to Braavos to serve the Many-Faced God.',
    sections: [
      { h: 'The wolf girl', p: [
        'Arya was nothing like her sister Sansa. She hated needles and songs, loved riding and swordplay, and named her direwolf Nymeria after the warrior queen. At [[winterfell|Winterfell]] she was a trial to Septa Mordane; at [[kings-landing|King’s Landing]] she trained in the water dance with Syrio Forel, the Braavosi swordsman, and when her father fell, Syrio held off the Kingsguard so she could escape through the tunnels under the Red Keep.',
        'She made her way out of the city as “Arry,” a boy recruit for the [[nights-watch|Night’s Watch]] under Yoren’s protection. The farmland of the riverlands was burning, the road was full of refugees and predators, and Yoren died defending his recruits from Amory Lorch’s men. Arya was captured and taken to Harrenhal, where she became a servant — and met the mysterious prisoner Jaqen H’ghar, who killed the men she named and gave her an iron coin, teaching her the words *valar morghulis*.',
      ]},
      { h: 'The House of Black and White', p: [
        'Arya escaped Harrenhal with Gendry and Hot Pie, was captured by the Brotherhood Without Banners, shadowed the [[sandor-clegane|Hound]] across the riverlands, and eventually sailed from Saltpans to [[braavos|Braavos]] with the iron coin. At the House of Black and White she became a novice of the [[orders-and-societies|Faceless Men]].',
        'In Braavos she sold oranges as Cat of the Canals, took her first steps into skinchanging through Nymeria’s dreams, killed the deserter Dareon, and was blinded as penance; she regained her sight by warging into a cat and was sent to kill a target on a ship, then took a new face and finished her first sanctioned assassination. Beneath every new name, the little wolf of the North still sharpens her needle for the names on her list.',
      ]},
    ],
    related: ['house-stark', 'sandor-clegane', 'braavos', 'orders-and-societies', 'jon-snow', 'sansa-stark'],
  },
  {
    slug: 'bran-stark', name: 'Bran Stark', epithet: 'Bran the Broken, Prince of Winterfell', category: 'Stark', house: 'house-stark',
    born: '290 AC', aliases: 'The Winged Wolf, Brandon Stark', titles: 'Prince of Winterfell, heir to the North',
    allegiance: '[[house-stark|House Stark]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords (POV)',
    summary: 'The climbing, curious second son of Ned and Catelyn who was crippled by Jaime Lannister and has become a greenseer, journeying beyond the Wall to the cave of the last of the children of the forest.',
    sections: [
      { h: 'The broken boy', p: [
        'Bran was seven when he climbed the Broken Tower of [[winterfell|Winterfell]] and saw [[jaime-lannister|Jaime]] and [[cersei-lannister|Cersei]] together. Jaime pushed him from the window; Bran fell and woke crippled. He named his direwolf Summer, rode a special saddle Tyrion designed for him, and learned to escape into the skin of the wolf. His recovery was marked by dreams of a three-eyed crow that promised to teach him to fly.',
        'When [[theon-greyjoy|Theon Greyjoy]] took Winterfell, Bran hid with Rickon in the crypts; the castle was sacked and burned by [[roose-bolton|Roose Bolton]]’s men under Ramsay. Bran surfaced and, with [[house-reed|Jojen and Meera Reed]], Hodor and Rickon and Osha, left the ruins. Step by step he journeyed north to the Wall — passing through the Nightfort, meeting Samwell Tarly and the mysterious Coldhands — while developing his gift for warging and greensight.',
      ]},
      { h: 'The cave of the Last Greenseer', p: [
        'Bran went beyond the Wall into the cave of the children of the forest, guided by Coldhands, where the ancient greenseer Brynden Rivers — once Lord Bloodraven, Hand of the King and Lord Commander of the Night’s Watch — waits with the roots of a weirwood throne. Jojen grew frail and foresaw his own death; Meera carried Bran through the snow while Hodor carried him when he could not walk.',
        'In the cave Bran learned to open his third eye and to see through the weirwood trees, witnessing glimpses of the past and the whole story of his family. But the cave is a prison as much as a school, and the Others and their wights creep ever closer. Bran is now something more than a boy, and the old gods have plans for him that even he does not understand.',
      ]},
    ],
    related: ['house-stark', 'house-reed', 'beyond-the-wall', 'magic', 'jon-snow', 'winterfell'],
  },
  {
    slug: 'rickon-stark', name: 'Rickon Stark', epithet: 'The youngest wolf of Winterfell', category: 'Stark', house: 'house-stark',
    born: '295 AC', aliases: 'Prince of Winterfell',
    allegiance: '[[house-stark|House Stark]]', books: 'A Game of Thrones, A Clash of Kings',
    summary: 'The youngest son of Ned and Catelyn, a wild child of five who hid in the crypts when Theon took Winterfell and fled north into hiding with the wildling Osha and his black direwolf Shaggydog.',
    sections: [
      { h: 'The wild pup', p: [
        'Rickon was three when the series began, a fierce and unpredictable little boy whose black direwolf Shaggydog was as savage as his temper. His mother was often away and his father rode south; after Ned’s death he clung to the wildling Osha, who became his nurse. When Theon Greyjoy seized Winterfell, Rickon and Bran hid in the crypts, and when the castle was burned they fled into the snow.',
        'Somewhere on the road north of Winterfell, Rickon and Osha parted from Bran and the Reeds and struck off on their own. Rickon, Osha and Shaggydog vanished into the wilds while Bran and the Reeds went north to the Wall. The North’s enemies have not found them, but Lord Wyman Manderly of White Harbor has heard a whisper of where the boy is, and he sends [[davos-seaworth|Davos Seaworth]] to bring Rickon home from the island of Skagos.',
      ]},
    ],
    related: ['house-stark', 'bran-stark', 'davos-seaworth', 'house-manderly', 'winterfell'],
  },
  {
    slug: 'jon-snow', name: 'Jon Snow', epithet: 'Lord Commander of the Night’s Watch', category: "Night's Watch", house: 'house-stark',
    born: '283 AC', titles: 'Lord Commander of the Night’s Watch, Steward of Castle Black (formerly)', aliases: 'Lord Snow, The Bastard of Winterfell, King Crow, Lord Commander',
    allegiance: '[[nights-watch|The Night’s Watch]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Dance with Dragons (POV)',
    quote: { text: 'Edd, fetch me a block.', src: 'Jon Snow, A Dance with Dragons' },
    summary: 'The bastard son of Eddard Stark, raised at Winterfell beside Robb and his trueborn siblings, who took the black, loved a wildling, rose to command the Night’s Watch, and was stabbed by his own brothers at the end of A Dance with Dragons.',
    sections: [
      { h: 'The bastard of Winterfell', p: [
        'Jon was raised at [[winterfell|Winterfell]] with the same lessons as Robb but always aware that he was the bastard, the boy whose mother Ned would never name. His mother’s identity is the deepest secret in the series: the novels have not yet confirmed it, but they have laid hints that Jon is the son of [[lyanna-stark|Lyanna Stark]] and [[rhaegar-targaryen|Rhaegar Targaryen]], born at the Tower of Joy and passed off as Ned’s bastard to protect him from Robert’s vengeance. He has a white direwolf, Ghost.',
        'Jon could not inherit, so he joined the [[nights-watch|Night’s Watch]] with his uncle [[benjen-stark|Benjen]] as his model. At Castle Black he was at first the isolated noble boy among thieves and murderers, then the protégé of [[jeor-mormont|Jeor Mormont]], who made him his steward. On the great ranging beyond the Wall he was taken by wildlings, spared by [[ygritte|Ygritte]], and ordered by the dying Qhorin Halfhand to infiltrate the free folk and learn the truth about their assault on the Wall.',
      ]},
      { h: 'Lord Commander', p: [
        'Jon lived among the wildlings under the glamour of the **King Crow**, loved Ygritte, and broke with her and their host when he saw his brothers in danger. He held the Wall through the Battle of Castle Black, was elected 998th Lord Commander, and found himself forced to ally with [[stannis-baratheon|Stannis Baratheon]] to feed the wildlings he had brought south. He negotiated with Tycho Nestoris of the Iron Bank, dealt with the Boltons’ false Arya, and sent [[samwell-tarly|Samwell Tarly]] to Oldtown to become a maester.',
        'Jon’s plan to march on Winterfell with wildlings after receiving [[ramsay-bolton|Ramsay Bolton]]’s taunting letter split the Watch. At the end of A Dance with Dragons, Bowen Marsh and other stewards stabbed him beneath the Wall, each saying *for the Watch*. Whether Jon survives, and what he becomes if he does, is one of the great questions of the series.',
      ]},
    ],
    related: ['nights-watch', 'the-wall', 'house-stark', 'lyanna-stark', 'rhaegar-targaryen', 'ygritte', 'mance-rayder'],
  },
  {
    slug: 'benjen-stark', name: 'Benjen Stark', epithet: 'First Ranger of the Night’s Watch', category: "Night's Watch", house: 'house-stark',
    born: '267 AC (approx.)', status: 'Unknown — missing beyond the Wall', titles: 'First Ranger of the Night’s Watch', aliases: 'Benjen',
    allegiance: '[[nights-watch|The Night’s Watch]]', books: 'A Game of Thrones',
    summary: 'Ned Stark’s younger brother, who served as First Ranger of the Night’s Watch and rode beyond the Wall on a ranging, never to return.',
    sections: [
      { h: 'The last brother', p: [
        'The youngest of Rickard Stark’s children, Benjen was a boy at Winterfell when his father and brother Brandon were murdered and his sister Lyanna died. Once Ned was safely returned from the south and Winterfell had an heir, Benjen took the black, following the old northern tradition of finding honor on the Wall when there is no inheritance at home.',
        'He rose to be First Ranger, the Watch’s boldest and most experienced leader of rangings, and he was the one who brought news of the Watch’s needs to [[winterfell|Winterfell]] in the first book. After the disappearance of Ser Waymar Royce’s party, Benjen led a ranging into the Haunted Forest and never came back. His horse returned alone, and two corpses of his men were brought south and proved to be wights. What became of Benjen remains one of the oldest mysteries in the North.',
      ]},
    ],
    related: ['house-stark', 'nights-watch', 'beyond-the-wall', 'the-wall', 'jon-snow'],
  },
  {
    slug: 'lyanna-stark', name: 'Lyanna Stark', epithet: 'The She-Wolf of Winterfell', category: 'Stark', house: 'house-stark',
    born: '266 AC', died: '283 AC at the Tower of Joy', aliases: 'The She-Wolf',
    allegiance: '[[house-stark|House Stark]]', books: 'Mentioned in A Game of Thrones and later novels',
    summary: 'Ned Stark’s spirited sister, betrothed to Robert Baratheon and carried off — or won — by Prince Rhaegar Targaryen. Her death in a bed of blood at the Tower of Joy is the mystery behind the whole saga.',
    sections: [
      { h: 'The wolf maid', p: [
        'Lyanna was wild and beautiful, a superb horsewoman who loved riding and would not be tamed by courtesies. She was betrothed to [[robert-baratheon|Robert Baratheon]], who adored the thought of her, though Lyanna reportedly doubted he could keep to one bed. At the great tourney at Harrenhal, Prince [[rhaegar-targaryen|Rhaegar Targaryen]] passed over his own wife Elia Martell and crowned Lyanna the queen of love and beauty, laying a garland of blue winter roses in her lap.',
        'A year later Rhaegar and Lyanna vanished together and the story says he took her by force; the realm has believed so for a generation, but [[house-reed|Howland Reed]] and the surviving Kingsguard knew otherwise, and the novels hint strongly that Lyanna went willingly, perhaps married Rhaegar in secret. Her brother Brandon rode to King’s Landing to demand her return and was murdered with his father by the Mad King; Robert’s Rebellion followed.',
      ]},
      { h: 'Promise me, Ned', p: [
        'At the end of the war, Ned Stark and six companions reached the Tower of Joy in Dorne, where three Kingsguard — Ser Arthur Dayne, Ser Oswald Whent and Ser Gerold Hightower — stood guard. Only Ned and Howland Reed left alive. Inside, Ned found his sister dying in a bed of blood, and she made him promise something that he never spoke of, a promise that haunted him for the rest of his life.',
        'Ned returned north with her bones and with a bastard son, [[jon-snow|Jon Snow]], and lied about the boy’s mother even to his wife. In the crypts of Winterfell her statue holds a sword and a wreath of blue roses; the most widely believed reading of the books is that Jon is Lyanna’s son by Rhaegar, and that the promise was to protect him.',
      ]},
    ],
    related: ['house-stark', 'rhaegar-targaryen', 'jon-snow', 'eddard-stark', 'roberts-rebellion', 'house-reed'],
  },

  // ───────────────────────────── HOUSE TARGARYEN ─────────────────────────────
  {
    slug: 'daenerys-targaryen', name: 'Daenerys Targaryen', epithet: 'Mother of Dragons, Khaleesi, Queen of Meereen', category: 'Targaryen', house: 'house-targaryen',
    born: '284 AC on Dragonstone', titles: 'Princess of House Targaryen, Khaleesi of the Great Grass Sea, Breaker of Chains, Mother of Dragons, Queen of Meereen, Mhysa', aliases: 'Dany, Daenerys Stormborn, The Unburnt, The Mother of Dragons',
    allegiance: '[[house-targaryen|House Targaryen]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Dance with Dragons (POV)',
    quote: { text: 'If I look back, I am lost.', src: 'Daenerys Targaryen' },
    summary: 'The last trueborn Targaryen, born during a storm on Dragonstone and raised in exile. Sold to a Dothraki khal and left penniless, she hatched three dragons and became the most powerful and disruptive force in the east.',
    sections: [
      { h: 'Stormborn', p: [
        'Daenerys was born on Dragonstone as the last Targaryen fleet was dashed to pieces by a storm, and her mother Queen Rhaella died in childbed. Her brother [[viserys-targaryen|Viserys III]], the Beggar King, dragged her across the Free Cities, selling their mother’s crown and telling her that their father’s murderers must be punished. To buy a Dothraki army he sold her in marriage to Khal [[khal-drogo|Drogo]].',
        'At first a frightened girl given to a warlord, Dany found her own strength with the exiled knight [[jorah-mormont|Jorah Mormont]] and her handmaids. She came to love Drogo, and when his wound festered into death, she burned his body on a pyre together with the witch Mirri Maz Duur and walked into the flames. When the fire died, she emerged unburnt with three living dragons — Drogon, Rhaegal and Viserys — the first in the world for over a century. The Dothraki followed her as the **Unburnt** and the **Mother of Dragons**.',
      ]},
      { h: 'The Breaker of Chains', p: [
        'Dany crossed the Red Waste to Qarth, survived the House of the Undying, and sailed for Slaver’s Bay. She bought the Unsullied at Astapor and turned them on their masters, then broke the slave trade at Yunkai and burned the slavers’ fleet at Meereen. At Meereen the freed slaves cried out **Mhysa** — Mother — and she set herself to rule, though the city taught her that conquering is easier than governing.',
        'She freed the slaves of Astapor, Yunkai and Meereen, then learned that conquering is easier than governing. She wed the noble Hizdahr zo Loraq to make peace with the Meereenese, reopened the fighting pits, and took [[barristan-selmy|Barristan Selmy]] into her Queensguard; [[jorah-mormont|Jorah Mormont]] she had already banished for betraying her to Varys. At Daznak’s Pit the dragon Drogon returned to her in a storm of fire, and she climbed onto his back and flew. At the end of A Dance with Dragons she is alone and feverish on the Dothraki sea, found at last by a Dothraki horde led by Khal Jhaqo. The dragon queen is coming home — or going to war.',
      ]},
    ],
    related: ['house-targaryen', 'meereen', 'dragonstone', 'khal-drogo', 'jorah-mormont', 'barristan-selmy', 'dragons'],
  },
  {
    slug: 'viserys-targaryen', name: 'Viserys Targaryen', epithet: 'Viserys III, the Beggar King', category: 'Targaryen', house: 'house-targaryen',
    born: '276 AC', died: '298 AC at Vaes Dothrak', titles: 'King of the Andals, the Rhoynar and the First Men (claimant)', aliases: 'The Beggar King',
    allegiance: '[[house-targaryen|House Targaryen]]', books: 'A Game of Thrones',
    summary: 'The exiled Targaryen heir, known mockingly as the Beggar King, whose greed and cruelty drove him to sell his sister Daenerys to Khal Drogo — and then to demand his reward, and a crown.',
    sections: [
      { h: 'The last dragon', p: [
        'Viserys was eight when [[roberts-rebellion|Robert’s Rebellion]] destroyed his family. His mother Rhaella fled with him and the newborn Daenerys across the Narrow Sea, and he grew up moving from city to city to hide from Robert’s hired knives. Beautiful, sharp-featured and bitter, he called himself Viserys III and blamed the “Usurper” for every humiliation, while at the same time selling his sister’s hand to gain an army.',
        'When he brokered Daenerys’s marriage to Khal [[khal-drogo|Drogo]], he expected the khal to kill his enemies and make him king. Drogo had other ideas. At Vaes Dothrak, Viserys broke Dothraki law by drawing steel in the sacred city and drunkenly threatened Dany and her unborn child. Drogo granted his “golden crown”: a pot of melted gold poured over his head. His sister watched him die without moving.',
      ]},
    ],
    related: ['house-targaryen', 'daenerys-targaryen', 'khal-drogo', 'aerys-ii-targaryen'],
  },
  {
    slug: 'rhaegar-targaryen', name: 'Rhaegar Targaryen', epithet: 'Prince of Dragonstone, the Silver Prince', category: 'Targaryen', house: 'house-targaryen',
    born: '259 AC', died: '283 AC on the Trident', titles: 'Prince of Dragonstone', aliases: 'The Silver Prince, The Last Dragon',
    allegiance: '[[house-targaryen|House Targaryen]]', books: 'Mentioned throughout the series',
    summary: 'The most admired prince of his age — a musician, knight and scholar — whose obsession with prophecy and whose love for Lyanna Stark toppled the Targaryen dynasty.',
    sections: [
      { h: 'The prince who was promised', p: [
        'Rhaegar was the eldest son of [[aerys-ii-targaryen|Aerys II]] and Queen Rhaella, a melancholy, gifted boy who read voraciously, played the silver harp and jousted superbly. Something he read — probably a prophecy concerning the prince that was promised and the war for the dawn — convinced him to become a warrior. He married Elia Martell of Dorne and had two children with her, Rhaenys and Aegon, though Elia’s health nearly killed her in each birth.',
        'At the great tourney at Harrenhal in the Year of the False Spring, Rhaegar played his harp for the realm, then won the joust and crowned [[lyanna-stark|Lyanna Stark]] — not his wife Elia — as the queen of love and beauty. The next year he carried Lyanna away, an act his father’s enemies called abduction and that many readers believe was a secret elopement. Elia and the children remained in King’s Landing under Aerys’s power.',
      ]},
      { h: 'The Trident', p: [
        'The disappearance of Lyanna brought [[roberts-rebellion|Robert’s Rebellion]] down on the dragon lords. Rhaegar took up the command of his father’s armies and met [[robert-baratheon|Robert Baratheon]] in person at the fords of the Trident. Robert’s warhammer crushed his breastplate and ended the Targaryen cause. He died with a woman’s name on his lips.',
        'Rhaegar’s ghost haunts the saga. Robert hated him beyond reason, Connington loved him, and Ser [[barristan-selmy|Barristan Selmy]] says he would have been a better king than the realm ever knew. His son by Elia was murdered in the Sack of King’s Landing; his possible son by Lyanna, [[jon-snow|Jon Snow]], grew up in Winterfell; and a young man in the east now claims to be Aegon, Rhaegar’s son.',
      ]},
    ],
    related: ['house-targaryen', 'lyanna-stark', 'aerys-ii-targaryen', 'roberts-rebellion', 'jon-snow', 'robert-baratheon'],
  },
  {
    slug: 'aerys-ii-targaryen', name: 'Aerys II Targaryen', epithet: 'The Mad King', category: 'Targaryen', house: 'house-targaryen',
    born: '244 AC', died: '283 AC in the throne room of the Red Keep', titles: 'King of the Andals, the Rhoynar and the First Men, Lord of the Seven Kingdoms, Protector of the Realm', aliases: 'The Mad King, King Scab',
    allegiance: '[[house-targaryen|House Targaryen]]', books: 'Mentioned throughout the series',
    summary: 'The last Targaryen king to sit the Iron Throne, whose descent into paranoia and pyromaniac cruelty provoked Robert’s Rebellion and left King’s Landing packed with wildfire.',
    sections: [
      { h: 'Fire and blood', p: [
        'Aerys was charming and promising when he took the throne, ruling at first under the guidance of [[tywin-lannister|Tywin Lannister]] as Hand. The friendship soured, and Aerys’s mind decayed into jealousy and fire. He took to burning people alive as the price of his pleasure, trusted pyromancers more than maesters, and refused to cut his hair or nails, letting them grow until he was afraid to touch him.',
        'He humiliated Tywin, drove away or killed many of his own family and lords, and chose pyromancers as his advisors. In 282 AC he murdered Lord Rickard Stark by roasting him in his own armor while Rickard’s son Brandon strangled himself trying to save him. The North rose behind [[robert-baratheon|Robert Baratheon]], and Aerys answered by sending to the Free Cities for a marriage pact with the Dothraki and by planting wildfire caches beneath the capital.',
      ]},
      { h: 'The king is dead', p: [
        'At the Battle of the Trident [[rhaegar-targaryen|Rhaegar Targaryen]] died, and Aerys sent his wife and [[viserys-targaryen|Viserys]] to Dragonstone while keeping Elia Martell and her children as hostages. When Tywin Lannister’s army entered [[kings-landing|King’s Landing]] under a false peace, the king ordered his pyromancer to ignite the wildfire and burn the city rather than lose it. His own Kingsguard [[jaime-lannister|Jaime Lannister]] killed him in the throne room.',
        'Aerys is remembered as the monster from whom Baratheon rule saved the realm, though his son Rhaegar is remembered very differently. His green shoots are still found buried beneath the streets of the capital, and his daughter [[daenerys-targaryen|Daenerys]] has his old gods’ name, the blood of the dragon and, some whisper, his temper.',
      ]},
    ],
    related: ['house-targaryen', 'rhaegar-targaryen', 'jaime-lannister', 'roberts-rebellion', 'tywin-lannister', 'kings-landing'],
  },
  {
    slug: 'aemon-targaryen', name: 'Maester Aemon', epithet: 'Aemon Targaryen, the Blind Maester of Castle Black', category: 'Targaryen', house: 'house-targaryen',
    born: '198 AC', died: '300 AC in Braavos', titles: 'Maester of Castle Black (former)', aliases: 'Maester Aemon, Prince Aemon',
    allegiance: '[[nights-watch|The Night’s Watch]], [[house-targaryen|House Targaryen]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows',
    quote: { text: 'Egg, I dreamed that I was old.', src: 'Maester Aemon, A Feast for Crows' },
    summary: 'A hundred-and-two-year-old maester of Castle Black, who had refused a crown and served the Night’s Watch for most of a century in obscurity — the last of the Targaryens of Aerys’s generation to die in his bed.',
    sections: [
      { h: 'The prince who refused a crown', p: [
        'Aemon was the third son of King Maekar I Targaryen and the brother of Aegon V, called Egg. Given to the Citadel to forge his chain, he became a maester and served in the riverlands before King Maekar died. The Great Council of 233 AC offered Aemon the throne, but he refused it rather than break his vows as a maester and passed the crown to his brother Aegon instead.',
        'When Aegon’s descendant [[aerys-ii-targaryen|Aerys II]] took the throne, Aemon wrote to the Citadel about the growing madness in his family; the Citadel sent him to the Wall as a maester of Castle Black so that he might not be used against his kin. He grew blind in his long service and was cared for by his steward, [[samwell-tarly|Samwell Tarly]].',
      ]},
      { h: 'The last journey', p: [
        'At Castle Black Aemon befriended the young [[jon-snow|Jon Snow]], who reminded him of his brother Egg, and counselled him on love, duty and the death of kings. He was present when Jon was elected Lord Commander and helped him navigate the politics of the Watch. When [[stannis-baratheon|Stannis Baratheon]] offered to make Jon Lord of Winterfell, Aemon warned Jon that a bastard could never be safe in the north.',
        'After [[daenerys-targaryen|Daenerys]] hatched her dragons, Aemon realised she was the last hope of his house, and Sam sent him east with Gilly and her babe to seek her out. The old maester died in Braavos before he could reach her, murmuring of a brother he had loved and a dream of being old. His passing left the world without a single Targaryen of the old generation.',
      ]},
    ],
    related: ['house-targaryen', 'nights-watch', 'jon-snow', 'samwell-tarly', 'the-wall'],
  },

  // ───────────────────────────── HOUSE LANNISTER ─────────────────────────────
  {
    slug: 'tyrion-lannister', name: 'Tyrion Lannister', epithet: 'The Imp, the Halfman', category: 'Lannister', house: 'house-lannister',
    born: '273 AC', titles: 'Acting Hand of the King, Master of Coin, Lord of Casterly Rock (claimant)', aliases: 'The Imp, Halfman, The Giant of Lannister, Hugor Hill, Yollo',
    allegiance: '[[house-lannister|House Lannister]] (estranged)', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Dance with Dragons (POV)',
    quote: { text: 'Never forget what you are. The rest of the world will not. Wear it like armor, and it can never be used to hurt you.', src: 'Tyrion Lannister, A Game of Thrones' },
    summary: 'A dwarf born to Tywin Lannister and blamed for his mother’s death, Tyrion survived his family through wit, wine and books. He saved King’s Landing and then killed his father, and is now an exile in the east.',
    sections: [
      { h: 'The Halfman', p: [
        'Tyrion was born a dwarf, and his mother Joanna died bringing him into the world. His father [[tywin-lannister|Tywin]] never forgave him and his sister [[cersei-lannister|Cersei]] hated him from the cradle; only his brother [[jaime-lannister|Jaime]] treated him as a person. Tyrion answered the world’s contempt by making himself the cleverest man in the room, arming himself with books, wine and a biting tongue, and finding love where he could — first with the crofter’s daughter Tysha, whom Tywin had gang-raped and cast off, and later with the whore Shae.',
        'The war gave him his chance. As acting Hand of the King, Tyrion prepared King’s Landing for [[stannis-baratheon|Stannis]]’s assault, forged the chain across the Blackwater, and saved the city with wildfire. He was rewarded with a marriage to [[sansa-stark|Sansa Stark]], a girl who could not bear to look at him, and with a sister who was determined to destroy him.',
      ]},
      { h: 'A kinslayer', p: [
        'When [[joffrey-baratheon|Joffrey]] died at his own wedding feast, Cersei named Tyrion his murderer. He was tried before his father, watched Cersei’s witnesses shatter his alibis, and saw his own lover Shae lie about him. His champion in trial by combat, Prince [[oberyn-martell|Oberyn Martell]], was killed by [[gregor-clegane|Gregor Clegane]], and Tyrion was condemned to die.',
        'Jaime freed him from the black cells; Varys smuggled him out of the city. Before he fled, Tyrion found Shae in his father’s bed, strangled her, and then shot Tywin dead with a crossbow while he sat in the privy. In exile in Essos he drank himself numb, was captured by [[jorah-mormont|Jorah]], sold as a slave, and ended up with the Second Sons outside Meereen, where he found his purpose again in the service of [[daenerys-targaryen|Daenerys Targaryen]]. He is a kinslayer twice over, a dwarf who killed the greatest lion of them all, and he has not finished paying his debts.',
      ]},
    ],
    related: ['house-lannister', 'tywin-lannister', 'cersei-lannister', 'jaime-lannister', 'sansa-stark', 'daenerys-targaryen'],
  },
  {
    slug: 'jaime-lannister', name: 'Jaime Lannister', epithet: 'The Kingslayer, Lord Commander of the Kingsguard', category: 'Lannister', house: 'house-lannister',
    born: '266 AC', titles: 'Lord Commander of the Kingsguard, Warden of the East (granted, renounced)', aliases: 'The Kingslayer, The Lion of Lannister, Goldenhand the Just',
    allegiance: '[[house-lannister|House Lannister]], [[orders-and-societies|Kingsguard]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows (POV)',
    quote: { text: 'There are no men like me. There’s only me.', src: 'Jaime Lannister, A Storm of Swords' },
    summary: 'The golden knightslayer: the finest sword of his generation, who killed the Mad King he was sworn to protect and must live forever with the name. His lost hand taught him what he had never learned as a whole man.',
    sections: [
      { h: 'The golden hand', p: [
        'Jaime was the eldest son of [[tywin-lannister|Tywin Lannister]] and twin to [[cersei-lannister|Cersei]], raised in his father’s shadow and made a Kingsguard by [[aerys-ii-targaryen|Aerys II]] as a calculated insult to Tywin. He was a prodigy with a sword, beautiful and utterly convinced of his own worth. During the Sack of [[kings-landing|King’s Landing]] he killed Aerys, whose wildfire plot would have burned the city; he was rewarded not with gratitude but with the name **Kingslayer**, a title every singer repeats.',
        'He fathered Cersei’s three children, pushed [[bran-stark|Bran]] from a tower to keep their secret, and cut down Eddard Stark’s guards in the street. Captured at the Whispering Wood by [[robb-stark|Robb Stark]], he was later freed by [[catelyn-stark|Catelyn]] and escorted to King’s Landing by [[brienne-of-tarth|Brienne of Tarth]]. The journey went wrong: Vargo Hoat’s Bloody Mummers captured them, and Jaime lost his right hand.',
      ]},
      { h: 'Goldenhand', p: [
        'The loss of his sword hand broke him and then remade him. Sworn in secret to find Sansa and Arya for Catelyn, he saved Brienne from a bear pit and felt something for her that he could not put into words. Back in King’s Landing he was made Lord Commander of the Kingsguard and took his role more seriously than anyone expected, filling his white book with deeds rather than dishonor.',
        'He refused to condemn Tyrion and freed him, rejected Cersei when she asked him to be her champion, and rode to the riverlands to settle the war. There he lifted the siege of Riverrun with words instead of fire, and then vanished from his camp with Brienne on a mission only she knows: to answer for his crimes before Lady Stoneheart. Jaime’s story is the story of a man whose past cannot be outrun, and whose best self is still a work in progress.',
      ]},
    ],
    related: ['house-lannister', 'cersei-lannister', 'brienne-of-tarth', 'tywin-lannister', 'aerys-ii-targaryen', 'catelyn-stark'],
  },
  {
    slug: 'cersei-lannister', name: 'Cersei Lannister', epithet: 'Queen Regent, Queen Mother', category: 'Lannister', house: 'house-lannister',
    born: '266 AC', titles: 'Queen Regent, Queen Dowager, Lady of Casterly Rock, Light of the West', aliases: 'The Queen Regent, The Mother of Madness',
    allegiance: '[[house-lannister|House Lannister]]', books: 'A Feast for Crows (POV); appears from A Game of Thrones',
    quote: { text: 'When you play the game of thrones, you win or you die.', src: 'Cersei Lannister, A Game of Thrones' },
    summary: 'The beautiful, arrogant and increasingly paranoid queen of the Seven Kingdoms, who married Robert Baratheon and bore three children by her brother Jaime. Her grasp of power was always tighter than her understanding of it.',
    sections: [
      { h: 'The queen who was promised', p: [
        'Cersei grew up as Tywin Lannister’s golden daughter, twin to Jaime and utterly convinced of her own superiority. As a girl she visited a wood witch called Maggy the Frog and was given a prophecy: that she would be queen until a younger, more beautiful queen cast her down, that her three children would wear golden crowns and then golden shrouds, and that her little brother would kill her. She has lived her whole life trying to evade that prophecy by force of will.',
        'Tywin married her to [[robert-baratheon|Robert Baratheon]], a king she despised for loving [[lyanna-stark|Lyanna]]’s memory and for humiliating her with his whores. Her marriage was barren of love and full of hate, and she took her revenge in Jaime’s bed. [[joffrey-baratheon|Joffrey]], [[myrcella-baratheon|Myrcella]] and [[tommen-baratheon|Tommen]] are Jaime’s children, and Robert never knew.',
      ]},
      { h: 'A queen in chains', p: [
        'After Robert’s death Cersei’s schemes drove the realm into war, and after Joffrey’s death Tyrion’s trial and Tywin’s murder she became Queen Regent for the young Tommen. Her rule was a disaster of paranoia, corruption and petty cruelty: she alienated the [[house-tyrell|Tyrells]], filled the court with flatterers, paid her debts with promises and armed the Faith Militant, who soon turned on her. The Faith arrested her for adultery and treason and imprisoned her in the Great Sept.',
        'For penance Cersei was stripped and forced to walk naked through the streets of King’s Landing to the Red Keep, her shorn hair and her shame watched by the whole city and by a young beauty the crowd called a new queen. She awaits trial by combat, to be fought for her by her new champion, a huge silent knight in white armor called Ser Robert Strong, who is widely believed to be the reanimated [[gregor-clegane|Gregor Clegane]]. One way or another, her brother’s hands are around her future.',
      ]},
    ],
    related: ['house-lannister', 'jaime-lannister', 'tywin-lannister', 'joffrey-baratheon', 'margaery-tyrell', 'kings-landing'],
  },
  {
    slug: 'tywin-lannister', name: 'Tywin Lannister', epithet: 'Lord of Casterly Rock, the Great Lion', category: 'Lannister', house: 'house-lannister',
    born: '239 AC', died: '300 AC in the Tower of the Hand', titles: 'Lord of Casterly Rock, Warden of the West, Hand of the King, Protector of the Realm', aliases: 'The Great Lion, The Old Lion',
    allegiance: '[[house-lannister|House Lannister]]', books: 'A Game of Thrones, A Storm of Swords (appears)',
    quote: { text: 'A lion doesn’t concern himself with the opinions of the sheep.', src: 'Tywin Lannister' },
    summary: 'The richest and most feared lord in the Seven Kingdoms, who restored Lannister power at home with fire and blood and nearly won the War of the Five Kings through strategy and treachery — before his hated son killed him.',
    sections: [
      { h: 'The lion of the Rock', p: [
        'Tywin was the eldest son of the weak, amiable Lord Tytos Lannister, whose vassals laughed at the Lannisters until Tywin took their measure. He crushed the rebellious Reynes of Castamere and the Tarbecks, erased their houses from memory — the song *The Rains of Castamere* commemorates it — and made the Lannisters feared and rich again. As Hand of the King to [[aerys-ii-targaryen|Aerys II]] he governed the Seven Kingdoms for twenty years with cold efficiency until the king’s jealousy drove him back to the Rock.',
        'When [[roberts-rebellion|Robert’s Rebellion]] reached its end, Tywin held back until the last moment and then sacked [[kings-landing|King’s Landing]] in Robert’s name. His men — [[gregor-clegane|Gregor Clegane]] and Amory Lorch — murdered Rhaegar’s children and Elia Martell. Tywin presented their bodies in red cloaks and sealed the alliance by wedding [[cersei-lannister|Cersei]] to the new king.',
      ]},
      { h: 'The Rains of Castamere', p: [
        'Tywin’s marriage to Joanna Lannister produced Cersei, Jaime and the dwarf Tyrion, whom he never forgave for Joanna’s death. He spent his later years trying to restore the family name through his children and found them all wanting. In the [[war-of-the-five-kings|War of the Five Kings]] he fought [[robb-stark|Robb Stark]] to a standstill, won the Tyrells and the Freys with promises, and arranged the Red Wedding from his camp while denying any part in it.',
        'He became Hand again under Joffrey and Tommen and might have saved the dynasty, but he made the mistake of humiliating Tyrion once too often. After Tyrion was condemned for Joffrey’s murder, he escaped and found Tywin in the privy with Shae, and killed them both. Tywin Lannister left behind a family held together only by his fear, debts no one else can pay, and a name that no one will ever laugh at again.',
      ]},
    ],
    related: ['house-lannister', 'tyrion-lannister', 'cersei-lannister', 'jaime-lannister', 'war-of-the-five-kings', 'casterly-rock'],
  },
  {
    slug: 'joffrey-baratheon', name: 'Joffrey Baratheon', epithet: 'King Joffrey I, the Boy King', category: 'Lannister', house: 'house-lannister',
    born: '286 AC', died: '300 AC at the Purple Wedding', titles: 'King of the Andals, the Rhoynar and the First Men, Lord of the Seven Kingdoms, Protector of the Realm', aliases: 'Joffrey the Illborn, The Boy King',
    allegiance: '[[house-baratheon|House Baratheon]] (legally), [[house-lannister|House Lannister]] (by blood)', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords',
    summary: 'The sadistic blond boy who sat the Iron Throne after Robert’s death, actually fathered by Jaime Lannister. His cruelty and misrule made the war inevitable and his death a relief to nearly everyone.',
    sections: [
      { h: 'A king made of cruelty', p: [
        'Joffrey was the eldest child of [[cersei-lannister|Cersei]] and [[jaime-lannister|Jaime]], passed off as Robert’s heir. Handsome, golden-haired and charming when it suited him, he was a liar and a sadist from childhood: he once cut open a pregnant cat to see her kittens, and Robert beat him for it. As a boy he tormented [[sansa-stark|Sansa]] with promises of violence, shot starving prisoners with his crossbow, and had his guards beat her in the yard.',
        'When Robert died, Cersei placed the crown on his head and made [[eddard-stark|Eddard Stark]]’s execution the first act of his reign. [[robb-stark|Robb Stark]] and the North rose against him, [[stannis-baratheon|Stannis]] and [[renly-baratheon|Renly]] declared him a bastard, and the war that followed was his family’s making. Joffrey hid behind his mother and his Kingsguard, ordered the murder of Robert’s bastards, and threw away every chance of peace the Tyrells offered him.',
      ]},
      { h: 'The Purple Wedding', p: [
        'Joffrey was wed to [[margaery-tyrell|Margaery Tyrell]] in a grand ceremony at Baelor’s Sept, a match meant to bind the Reach to the Iron Throne. At the feast he humiliated [[tyrion-lannister|Tyrion]] by making him his cupbearer and poured wine on his head, then choked on poisoned wine at the height of the feast. He died clawing at his throat as the court watched.',
        'Cersei blamed Tyrion and put him on trial. In truth [[petyr-baelish|Petyr Baelish]] and [[olenna-tyrell|Olenna Tyrell]] had the strangler slipped into the king’s wine to protect Margaery and to buy influence, using the fool Dontos and Sansa as their unwitting tools. Joffrey’s legacy was a ruined realm and a crown that passed to his younger brother [[tommen-baratheon|Tommen]].',
      ]},
    ],
    related: ['house-lannister', 'house-baratheon', 'cersei-lannister', 'sansa-stark', 'margaery-tyrell', 'tommen-baratheon'],
  },
  {
    slug: 'tommen-baratheon', name: 'Tommen Baratheon', epithet: 'King Tommen I, the Gentle', category: 'Lannister', house: 'house-lannister',
    born: '291 AC', titles: 'King of the Andals, the Rhoynar and the First Men, Lord of the Seven Kingdoms, Protector of the Realm', aliases: 'Tommen, The Boy King',
    allegiance: '[[house-baratheon|House Baratheon]] (legally), [[house-lannister|House Lannister]] (by blood)', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows',
    summary: 'Joffrey’s sweet-natured younger brother, who became king as a pliable child and was caught between his mother Cersei and his young queen Margaery.',
    sections: [
      { h: 'A boy on the Iron Throne', p: [
        'Tommen was a soft, plump, good-hearted boy who loved kittens and disliked the harshness of his family. After [[joffrey-baratheon|Joffrey]] died at the Purple Wedding, the crown passed to Tommen, and he was soon married to the twice-widowed [[margaery-tyrell|Margaery Tyrell]]. He adored her, and the Tyrells cultivated him as a counter to his mother.',
        'Tommen is legally the son of [[robert-baratheon|Robert Baratheon]] and truly the son of [[jaime-lannister|Jaime]] and [[cersei-lannister|Cersei]], a truth that would destroy his claim if it could be proved. He spends his days with his cats and his seals, signing the decrees his mother places before him while the Faith Militant and the Tyrells tear the capital apart. At the end of A Dance with Dragons, Kevan Lannister’s murder leaves the boy-king in the hands of the Tyrells and the Faith.',
      ]},
    ],
    related: ['house-baratheon', 'house-lannister', 'cersei-lannister', 'margaery-tyrell', 'joffrey-baratheon', 'kings-landing'],
  },
  {
    slug: 'myrcella-baratheon', name: 'Myrcella Baratheon', epithet: 'Princess of the Seven Kingdoms', category: 'Lannister', house: 'house-lannister',
    born: '290 AC', titles: 'Princess of the Seven Kingdoms', aliases: 'Myrcella',
    allegiance: '[[house-baratheon|House Baratheon]] (legally), [[house-lannister|House Lannister]] (by blood)', books: 'A Game of Thrones, A Feast for Crows',
    summary: 'Cersei’s only daughter, a sweet and pretty princess sent to Dorne as a peace offering, where she was wounded in Arianne Martell’s attempt to crown her.',
    sections: [
      { h: 'The Dornish match', p: [
        'Myrcella was the second of Cersei and Jaime’s children, a clever, gentle girl with her mother’s golden hair and none of her cruelty. As part of the alliance with Dorne after [[tywin-lannister|Tywin]]’s death, Tyrion arranged her betrothal to Prince Trystane Martell, and she was sent to [[sunspear|Sunspear]] to be raised by Prince [[doran-martell|Doran]].',
        'Doran’s daughter [[arianne-martell|Arianne]] used Myrcella in her “queenmaker” plot, planning to crown the girl queen under Dornish law, but the attempt was stopped by Areo Hotah and Ser Arys Oakheart was killed. In the chaos, the rogue knight Darkstar slashed Myrcella’s face and took her ear. The girl has recovered from her wounds and remains in Dorne, where her claim and her safety are both pieces in a bigger game.',
      ]},
    ],
    related: ['house-lannister', 'house-martell', 'cersei-lannister', 'arianne-martell', 'sunspear'],
  },

  // ───────────────────────────── HOUSE BARATHEON ─────────────────────────────
  {
    slug: 'robert-baratheon', name: 'Robert Baratheon', epithet: 'King Robert I, the Usurper', category: 'Baratheon', house: 'house-baratheon',
    born: '262 AC', died: '298 AC on a boar hunt', titles: 'King of the Andals, the Rhoynar and the First Men, Lord of the Seven Kingdoms, Protector of the Realm', aliases: 'The Demon of the Trident, The Usurper, The Fat King',
    allegiance: '[[house-baratheon|House Baratheon]]', books: 'A Game of Thrones',
    summary: 'The great warrior who won the Iron Throne with his warhammer and then lost himself in wine, feasts and women. His death set the War of the Five Kings in motion.',
    sections: [
      { h: 'The Demon of the Trident', p: [
        'Young Robert Baratheon was a giant of a man, black-haired, thunderously strong and made for war. He fostered at the Eyrie with [[eddard-stark|Ned Stark]] under Jon Arryn, and loved only one woman, [[lyanna-stark|Lyanna Stark]]. When Lyanna vanished with [[rhaegar-targaryen|Rhaegar Targaryen]], Robert rose in rebellion, killed the prince on the Trident with a blow of his warhammer, and took the throne by right of victory. He never forgave the Targaryens and never loved another woman as he had loved Lyanna.',
        'Robert was a poor king. He hated the council, the ledgers and the court, and left the ruling to Jon Arryn and then to his Hand, while he drank, hunted and whored through the gold of the realm. He squandered the treasury, borrowed fortunes from the Lannisters and the Iron Bank, and married [[cersei-lannister|Cersei]], who despised him as he despised her. He fathered bastards across the land — Gendry, Edric Storm, Mya Stone and others — but no trueborn child of his own.',
      ]},
      { h: 'The death of the king', p: [
        'Robert rode north to [[winterfell|Winterfell]] after Jon Arryn’s death and named Ned his new Hand. The two old friends hunted, drank and remembered the old days, while Ned discovered that Cersei’s children were not Robert’s. Wounded by a boar during a hunt — a boar helped along by Cersei’s cousin Lancel, who had strengthened his wine — Robert called for Ned and named him Protector of the Realm before he died.',
        'His death was the first domino of the [[war-of-the-five-kings|War of the Five Kings]]. Robert’s brothers [[stannis-baratheon|Stannis]] and [[renly-baratheon|Renly]] raised their banners, the Lannisters crowned Joffrey, and the realm bled for years. Ned remembered the man he had been; the singers still sing of the Demon of the Trident, not of the drunk who died on a boar hunt.',
      ]},
    ],
    related: ['house-baratheon', 'eddard-stark', 'cersei-lannister', 'rhaegar-targaryen', 'stannis-baratheon', 'kings-landing'],
  },
  {
    slug: 'stannis-baratheon', name: 'Stannis Baratheon', epithet: 'King Stannis I, Lord of Dragonstone', category: 'Baratheon', house: 'house-baratheon',
    born: '264 AC', status: 'Alive — encamped before Winterfell', titles: 'Lord of Dragonstone, Master of Ships (former), King of the Andals, the Rhoynar and the First Men (self-proclaimed)', aliases: 'The King in the Narrow Sea, The King at the Wall',
    allegiance: '[[house-baratheon|House Baratheon]], R’hllor', books: 'A Clash of Kings, A Storm of Swords, A Dance with Dragons (appears)',
    summary: 'Robert’s stern, joyless older brother and the rightful heir to the Iron Throne by law. He adopted the red god R’hllor, killed his brother Renly with a shadow, lost King’s Landing, saved the Wall, and marched north to win the North.',
    sections: [
      { h: 'Duty and grievance', p: [
        'Stannis was Robert’s younger brother, a dour, stubborn and painfully just man who held Dragonstone while Renly held Storm’s End, a slight he never forgave. He served as Master of Ships and crushed the Iron Fleet during the Greyjoy Rebellion, but felt all his service went unrewarded. After Jon Arryn’s death he fled to Dragonstone and began to investigate why the old Hand had died.',
        'He learned that Cersei’s children were bastards born of incest, and when Robert died he proclaimed himself King Stannis I. His cause was just but joyless; he had no friends, only duty. His wife Selyse and her priestess, the red woman [[melisandre|Melisandre]], converted him to the faith of R’hllor, and he took the Red Priestess’s shadow magic as a weapon. A shadow born of Melisandre’s body crept into [[renly-baratheon|Renly]]’s camp and cut his throat.',
      ]},
      { h: 'The king who came to save the Wall', p: [
        'Stannis lost his fleet and much of his host on the Blackwater when [[tywin-lannister|Tywin]] and the Tyrells fell on him, but he never surrendered. When the wildlings threatened the Wall, he answered the [[nights-watch|Night’s Watch]]’s plea, sailed north and smashed Mance Rayder’s host with his cavalry, earning the name **King at the Wall**. He offered [[jon-snow|Jon Snow]] Winterfell and the North, and was refused; he went on to rally mountain clans, take Deepwood Motte, and march through the snows toward [[winterfell|Winterfell]] and the Boltons.',
        'Stannis’s army is starving and freezing before the walls of Winterfell. His iron sense of right and wrong has made strange allies — wildlings, clansmen, the Iron Bank — and bitter enemies among his own followers. He burns men as offerings to the red god and grinds his teeth at every insult the world has ever handed him. Yet in a realm of schemers, Stannis alone never lies about what he wants: the throne that is his by law.',
      ]},
    ],
    related: ['house-baratheon', 'dragonstone', 'melisandre', 'the-wall', 'nights-watch', 'renly-baratheon', 'jon-snow'],
  },
  {
    slug: 'renly-baratheon', name: 'Renly Baratheon', epithet: 'Lord of Storm’s End, Master of Laws', category: 'Baratheon', house: 'house-baratheon',
    born: '277 AC', died: '299 AC at Storm’s End', titles: 'Lord of Storm’s End, Master of Laws of the small council, King of the Seven Kingdoms (self-proclaimed)', aliases: 'The Young Pretender',
    allegiance: '[[house-baratheon|House Baratheon]]', books: 'A Game of Thrones, A Clash of Kings',
    summary: 'Robert’s youngest brother: charming, generous and beautiful, loved by the people and the Tyrells, but he claimed a crown he had no right to and was killed by a shadow before he ever fought a battle.',
    sections: [
      { h: 'The smiling king', p: [
        'Renly was seven years younger than Robert and had little in common with him; a boy when Robert won the throne, he liked fine clothes, courtesies, tourneys and the company of clever young men. He was made Lord of Storm’s End and Master of Laws, and became the darling of the court, especially of the Tyrell family and [[loras-tyrell|Loras Tyrell]], who was his close companion and lover.',
        'When Robert died, Renly refused to support Stannis’s claim as the elder brother and declared himself king instead. The Tyrells and much of the chivalry of the Reach backed him, and his host was the largest ever gathered in the south of Westeros; he fought about it over peach and melee instead of war. His cause looked sure to win by sheer numbers.',
      ]},
      { h: 'The shadow', p: [
        'Renly’s army camped at Storm’s End and prepared to march on King’s Landing while [[stannis-baratheon|Stannis]] besieged the castle. Stannis refused to give way; Renly refused to bend; and on the night before battle, a shadow with Stannis’s face slipped through Renly’s guards and opened his throat from ear to ear. His host collapsed in panic and dispersed. [[brienne-of-tarth|Brienne]], who had been his sworn shield, was blamed for the murder and fled to Catelyn’s protection.',
        'Renly’s death destroyed the last chance of a quick end to the [[war-of-the-five-kings|War of the Five Kings]]. His claim was illegitimate, but he was young, generous and well-loved, and some still think the realm would have been kinder under his crown. His memory lived on in Stannis’s mind and in the rise of the Tyrells, who soon found another king to marry.',
      ]},
    ],
    related: ['house-baratheon', 'stannis-baratheon', 'loras-tyrell', 'house-tyrell', 'brienne-of-tarth', 'melisandre'],
  },
  {
    slug: 'davos-seaworth', name: 'Davos Seaworth', epithet: 'The Onion Knight, Hand of the King', category: 'Baratheon', house: 'house-baratheon',
    born: '265 AC (approx.) in Flea Bottom', titles: 'Ser Davos Seaworth, Lord of the Rainwood, Admiral of the Narrow Sea, Hand of the King to Stannis', aliases: 'The Onion Knight, The Smuggler',
    allegiance: '[[stannis-baratheon|Stannis Baratheon]]', books: 'A Clash of Kings, A Storm of Swords, A Dance with Dragons (POV)',
    summary: 'A former smuggler from the gutters of King’s Landing who became Stannis’s most honest knight. He lost four fingertips and four sons to Stannis’s cause, and is now sent on a desperate mission to find Rickon Stark.',
    sections: [
      { h: 'The onion smuggler', p: [
        'Davos was born in Flea Bottom and made his living smuggling onions and other goods past the taxmen — and past blockades. During the siege of Storm’s End he ran a boat of onions and salt fish through the Redwyne fleet to feed Stannis’s starving garrison. Stannis knighted him, made him a landed knight on Cape Wrath, and took the first joint of four fingers on his left hand as payment for his former crimes. Davos keeps the finger bones in a pouch around his neck for luck.',
        'Davos learned to read late, speaks plainly to lords who despise him, and loves Stannis with a loyalty few men understand. He followed Stannis into the war, commanded ships at the Blackwater, and lost four sons there. When he opposed the red god and Melisandre’s burnings, Stannis threw him in the cells, then forgave him and made him Hand of the King in place of a traitor.',
      ]},
      { h: 'The Hand’s mission', p: [
        'As Hand, Davos sailed to White Harbor to win the Manderlys to Stannis’s cause. He was thrown into a dungeon by Lord Wyman, who made a show of sending him a letter demanding his head; instead, the letter was a razor and the plan was a secret mission. Wyman told Davos that the true heir to the North, [[rickon-stark|Rickon Stark]], is alive and hidden on the island of Skagos, and that the North will rise for him.',
        'Davos is now sailing for Skagos with a smuggler’s instincts and a father’s heart, sent to bring a little boy home. He has been a friend to the lowly, a voice of restraint at Stannis’s council, and a witness to how far a king will go for his crown. If Davos succeeds, the North may have its lord again — and Stannis may win it with the boy’s name.',
      ]},
    ],
    related: ['stannis-baratheon', 'house-baratheon', 'house-manderly', 'rickon-stark', 'melisandre', 'dragonstone'],
  },
];
