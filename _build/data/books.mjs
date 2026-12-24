// The five published novels of A Song of Ice and Fire, plus their chapter tables.

export const books = [
  {
    slug: 'book-game-of-thrones', title: 'A Game of Thrones', acronym: 'AGOT', order: 1, year: 1996, era: '298 AC',
    quote: { text: 'When you play the game of thrones, you win or you die.', src: 'Cersei Lannister' },
    summary: 'The first book of the saga: Lord Eddard Stark leaves Winterfell to serve as Hand of the King, and the peace of the Seven Kingdoms cracks open around him while across the Narrow Sea Daenerys Targaryen is sold to a Dothraki khal.',
    sections: [
      { h: 'A realm at peace, a realm in peril', p: [
        'A Game of Thrones opens with a ranger of the [[nights-watch|Night’s Watch]] dying beyond [[the-wall|the Wall]] and the Others taking his body. In [[winterfell|Winterfell]], [[eddard-stark|Eddard Stark]] rules the North with his wife [[catelyn-stark|Catelyn]] and their children [[robb-stark|Robb]], [[sansa-stark|Sansa]], [[arya-stark|Arya]], [[bran-stark|Bran]] and [[rickon-stark|Rickon]], alongside Eddard’s bastard [[jon-snow|Jon Snow]] and his ward [[theon-greyjoy|Theon Greyjoy]]. King [[robert-baratheon|Robert Baratheon]] rides north to name Ned his Hand, and the Stark children find a litter of direwolf pups: one for each child, and a white one for Jon.',
        'The old Hand, [[jon-arryn|Jon Arryn]], died of a sudden fever, and the queen, [[cersei-lannister|Cersei]], is a Lannister. When Bran is pushed from a tower by [[jaime-lannister|Jaime]] after seeing the queen with her brother, the Starks are drawn into a capital ruled by secrets. Eddard takes Sansa and Arya south; Robb remains in the North; Jon goes to the Wall with his uncle [[benjen-stark|Benjen]]; Bran is left crippled. Across the Narrow Sea, [[daenerys-targaryen|Daenerys]] is married to Khal [[khal-drogo|Drogo]] by her brother [[viserys-targaryen|Viserys]], who wants a Dothraki army to reclaim the Iron Throne.',
      ]},
      { h: 'The fall of the Hand', p: [
        'In [[kings-landing|King’s Landing]], Eddard discovers that Robert’s supposed children — [[joffrey-baratheon|Joffrey]], [[tommen-baratheon|Tommen]] and [[myrcella-baratheon|Myrcella]] — are in truth Jaime’s, and that Jon Arryn was murdered over the same truth. Robert dies on a boar hunt, and Eddard, trusting to the law, tries to put [[stannis-baratheon|Stannis]] on the throne; [[petyr-baelish|Petyr Baelish]] betrays him, and Joffrey has him beheaded at the Great Sept of Baelor. In the same book, Catelyn seizes [[tyrion-lannister|Tyrion]] on the kingsroad and takes him to the [[the-eyrie|Eyrie]] for trial by combat; Bronn wins the trial, and Tyrion is freed.',
        'The book ends in fire and parting. Robb Stark is proclaimed King in the North; Sansa is a hostage of the Lannisters; Arya flees the city; Jon Snow rides beyond the Wall; Bran wakes crippled; and Daenerys, after Khal Drogo’s death, walks into her husband’s funeral pyre and emerges unburnt with three living dragons. The game of thrones has begun, and the pieces are scattered.',
      ]},
    ],
    facts: [['POVs', 'Eddard, Catelyn, Sansa, Arya, Bran, Jon, Tyrion, Daenerys (and Prologue)'], ['Notable chapters', 'Bran’s fall; the Hand’s tourney; the Tower of Joy dream; the birth of the dragons'], ['Ends with', 'Eddard’s execution, Robb crowned King in the North, Daenerys’s pyre']],
    related: ['eddard-stark', 'daenerys-targaryen', 'jon-snow', 'catelyn-stark', 'robert-baratheon', 'book-clash-of-kings'],
  },
  {
    slug: 'book-clash-of-kings', title: 'A Clash of Kings', acronym: 'ACOK', order: 2, year: 1998, era: '298 – 299 AC',
    quote: { text: 'There’s a beast in every man, and it stirs when you put a sword in his hand.', src: 'Ser Jorah Mormont' },
    summary: 'The second book: five kings fight over a broken realm while a red comet burns overhead. Stannis and Renly claim the throne, Robb holds the North, Balon’s ironborn take Winterfell, and Daenerys seeks allies in Qarth.',
    sections: [
      { h: 'The war of the kings', p: [
        'With Eddard dead, the Seven Kingdoms split. [[joffrey-baratheon|Joffrey]] holds [[kings-landing|King’s Landing]] under Cersei’s regency and Tyrion’s new authority as acting Hand; [[robb-stark|Robb Stark]] rules the North and the riverlands from [[riverrun|Riverrun]] after winning the Whispering Wood; [[stannis-baratheon|Stannis]] declares himself the rightful king and sails from [[dragonstone|Dragonstone]]; [[renly-baratheon|Renly]] claims the crown with the [[house-tyrell|Tyrells]]’ great host; and [[balon-greyjoy|Balon Greyjoy]] revives the kingdom of the Iron Islands. A red comet hangs in the sky, and every side reads its own victory in it.',
        'The war spreads everywhere. [[theon-greyjoy|Theon]] returns to the Iron Islands and seizes [[winterfell|Winterfell]] while Robb is in the west; [[arya-stark|Arya]] travels the burning riverlands disguised as a boy and becomes a serving girl in Harrenhal; [[bran-stark|Bran]] learns to warg into his direwolf, Summer; and [[davos-seaworth|Davos Seaworth]] and [[melisandre|Melisandre]] shape Stannis’s cause on Dragonstone. In the east, Daenerys crosses the Red Waste to Qarth, where the warlocks of the House of the Undying show her visions and she learns how little an army of three dragons can buy.',
      ]},
      { h: 'The Blackwater and after', p: [
        'A shadow conjured by Melisandre murders Renly in his tent, and his army passes to Stannis, though the Tyrells retreat to the Reach. Stannis sails for King’s Landing, and the book’s centrepiece is the **Battle of the Blackwater**: Tyrion’s chain and wildfire destroy Stannis’s fleet in the river, and the last-minute arrival of [[tywin-lannister|Tywin Lannister]] and the Tyrell host turns certain defeat into a Lannister victory. [[sandor-clegane|Sandor Clegane]] flees the flames, and Sansa remains a hostage in the Red Keep.',
        'The book ends with the realm still at war: Theon holds Winterfell uneasily, Bran and Rickon are believed dead, Arya escapes Harrenhal with Gendry and Hot Pie, Jon Snow infiltrates the wildlings under [[mance-rayder|Mance Rayder]], and Daenerys survives an assassination attempt in Qarth and escapes on a ship with [[barristan-selmy|Barristan Selmy]] in disguise. The war is not over; it is only changing shape.',
      ]},
    ],
    facts: [['POVs', 'Arya, Sansa, Tyrion, Bran, Jon, Daenerys, Theon, Davos, Catelyn (and Prologue)'], ['Notable chapters', 'The Battle of the Blackwater; the House of the Undying; Theon in Winterfell'], ['Ends with', 'The Lannister-Tyrell victory; Theon in Winterfell; Jon among the wildlings']],
    related: ['stannis-baratheon', 'renly-baratheon', 'tyrion-lannister', 'theon-greyjoy', 'daenerys-targaryen', 'book-storm-of-swords'],
  },
  {
    slug: 'book-storm-of-swords', title: 'A Storm of Swords', acronym: 'ASOS', order: 3, year: 2000, era: '299 – 300 AC',
    quote: { text: 'Jaime Lannister sends his regards.', src: 'Roose Bolton' },
    summary: 'The third and longest book: the decisive year of the war, in which the Red Wedding destroys the northern cause, Joffrey dies at his wedding, Daenerys conquers Meereen, and the Wall is nearly lost.',
    sections: [
      { h: 'The turn of the war', p: [
        'A Storm of Swords opens with the realm in flames and the war’s winners still unresolved. [[robb-stark|Robb Stark]]’s star is falling: he has broken his promise to the [[house-frey|Freys]], killed Rickard Karstark, and lost the North. [[tywin-lannister|Tywin]] fights in the riverlands, [[tyrion-lannister|Tyrion]] is named Master of Coin, and [[jaime-lannister|Jaime]] is freed from Riverrun by [[catelyn-stark|Catelyn]] and sent toward King’s Landing with [[brienne-of-tarth|Brienne of Tarth]]; on the road Jaime loses his sword hand to the Bloody Mummers.',
        'In the North, [[jon-snow|Jon Snow]] climbs the Wall with the wildlings, loves [[ygritte|Ygritte]], and escapes back to Castle Black before their attack. The Night’s Watch is nearly overwhelmed at the Battle of Castle Black until [[stannis-baratheon|Stannis Baratheon]] arrives with his cavalry to break the wildling host and take Mance Rayder prisoner. [[samwell-tarly|Samwell Tarly]] kills a White Walker with dragonglass, and [[bran-stark|Bran Stark]] journeys north toward the Wall with [[house-reed|Jojen and Meera Reed]].',
      ]},
      { h: 'Weddings, trials and dragons', p: [
        'The book’s central event is the **Red Wedding**: at the Twins, Walder Frey gives his daughter Roslin to [[edmure-tully|Edmure Tully]], then has the northern host massacred under guest right. Robb, Catelyn and Grey Wind die; Roose Bolton drives the knife and Tywin gets the credit. Days later, Arya and the Hound are still on the road in the riverlands, and the news of the massacre reaches every corner of the realm. Tyrion stands trial for the murder of [[joffrey-baratheon|Joffrey]], who choked on poisoned wine at his own wedding to [[margaery-tyrell|Margaery Tyrell]]; [[oberyn-martell|Oberyn Martell]] dies as Tyrion’s champion against [[gregor-clegane|Gregor Clegane]], and Jaime frees Tyrion, who kills [[tywin-lannister|Tywin]] and Shae before fleeing.',
        'In the east, Daenerys buys the Unsullied at Astapor, takes the city, and then takes Yunkai and Meereen, crucifying the slave-masters of Meereen and deciding to rule the city instead of sailing home. [[barristan-selmy|Barristan Selmy]] reveals himself and exposes Jorah’s spying, and Dany banishes Jorah. At the Wall, Jon is elected 998th Lord Commander. And in the north, the last scene is Catelyn’s body pulled from the river and raised, after Beric Dondarrion’s last kiss, as Lady Stoneheart.',
      ]},
    ],
    facts: [['POVs', 'Jaime, Catelyn, Arya, Tyrion, Davos, Sansa, Jon, Daenerys, Bran, Samwell (and Prologue/Epilogue)'], ['Notable chapters', 'The Red Wedding; Joffrey’s wedding and Tyrion’s trial; the Battle of Castle Black; Daenerys takes Meereen'], ['Ends with', 'Robb and Catelyn dead; Tyrion a kinslayer and exile; Jon Lord Commander; Lady Stoneheart']],
    related: ['robb-stark', 'tywin-lannister', 'joffrey-baratheon', 'daenerys-targaryen', 'jon-snow', 'book-feast-for-crows'],
  },
  {
    slug: 'book-feast-for-crows', title: 'A Feast for Crows', acronym: 'AFFC', order: 4, year: 2005, era: '300 AC (parallel with A Dance with Dragons)',
    quote: { text: 'No chance, and no choice.', src: 'Brienne of Tarth, A Feast for Crows' },
    summary: 'The fourth book: the war’s aftermath seen from the south, the riverlands, the Iron Islands, Dorne and Braavos, as Cersei’s regency collapses, the Freys and Boltons consolidate power, and new players enter the game.',
    sections: [
      { h: 'The aftermath in the south', p: [
        'A Feast for Crows takes place alongside A Dance with Dragons rather than before it, and it deliberately leaves out the Wall and the North, following instead the people left to rebuild — or finish ruining — the south. [[cersei-lannister|Cersei]] rules as Queen Regent for the child-king [[tommen-baratheon|Tommen]], surrounds herself with flatterers, alienates the [[house-tyrell|Tyrells]], and arms the Faith Militant, which soon arrests her. [[jaime-lannister|Jaime]] goes to the riverlands to end the siege of [[riverrun|Riverrun]], takes the castle with words, and then vanishes with [[brienne-of-tarth|Brienne of Tarth]].',
        'Brienne, carrying the Valyrian sword Oathkeeper and accompanied by Podrick Payne, searches the devastated riverlands for [[sansa-stark|Sansa Stark]]; she meets the Elder Brother of the Quiet Isle, is captured by the Brotherhood, and is given Lady Stoneheart’s terrible choice. Sansa, meanwhile, is hidden in the [[the-eyrie|Vale]] as Petyr Baelish’s bastard daughter Alayne Stone, and watches her aunt [[lysa-arryn|Lysa]] fall through the Moon Door. Arya reaches [[braavos|Braavos]] and the House of Black and White. [[samwell-tarly|Samwell Tarly]] sails for Oldtown with Gilly and the dying [[aemon-targaryen|Maester Aemon]], and arrives at the Citadel after Aemon’s death in Braavos.',
      ]},
      { h: 'The ironborn and the Dornish', p: [
        'In the Iron Islands, [[balon-greyjoy|Balon Greyjoy]] falls from the bridge at Pyke, and the **kingsmoot** chooses [[euron-greyjoy|Euron Crow’s Eye]] as king over his daughter [[asha-greyjoy|Asha]] and brother Victarion. Euron sends Victarion’s Iron Fleet across the world to fetch Daenerys and her dragons, and takes the Shield Islands at the mouth of the Mander. In the riverlands, Brienne discovers that the Hound is “dead” and that Sandor Clegane may live as a gravedigger on the Quiet Isle; Lady Stoneheart’s outlaws hang Freys wherever they find them.',
        'In Dorne, Prince [[doran-martell|Doran Martell]]’s daughter [[arianne-martell|Arianne]] plots to crown [[myrcella-baratheon|Myrcella Baratheon]] as queen; the plot fails, Arys Oakheart is killed, Darkstar maims Myrcella, and Arianne is imprisoned. In the Tower of the Sun, Doran reveals his true plans: a Targaryen restoration, with his son [[quentyn-martell|Quentyn]] already sailing east to offer for Daenerys. The book ends with Cersei’s walk of shame through King’s Landing, the arrest of Margaery by the Faith, and Sam’s arrival at the Citadel, where Archmaester Marwyn leaves for Meereen.',
      ]},
    ],
    facts: [['POVs', 'Cersei, Jaime, Brienne, Sansa/Alayne, Arya, Samwell, the ironborn (Aeron, Victarion, Asha), the Dornish (Arianne, A Hotah, Arys) and Prologue'], ['Notable chapters', 'The kingsmoot; Cersei’s walk of penance; the Queenmaker plot; Sam at the Citadel'], ['Ends with', 'Cersei shamed and awaiting trial; the kingsmoot’s new king; Doran’s secret Targaryen plan revealed']],
    related: ['cersei-lannister', 'jaime-lannister', 'brienne-of-tarth', 'euron-greyjoy', 'doran-martell', 'book-dance-with-dragons'],
  },
  {
    slug: 'book-dance-with-dragons', title: 'A Dance with Dragons', acronym: 'ADWD', order: 5, year: 2011, era: '300 AC (parallel with A Feast for Crows)',
    quote: { text: 'The night is dark and full of terrors.', src: 'Melisandre' },
    summary: 'The fifth book: the story returns to the North and the east, as Jon Snow leads the Night’s Watch through its greatest crisis, Stannis marches on Winterfell, Tyrion travels toward Daenerys, and Daenerys struggles to rule Meereen.',
    sections: [
      { h: 'The North and the Wall', p: [
        'A Dance with Dragons runs alongside A Feast for Crows, picking up the stories left hanging in the North and Essos. At the Wall, [[jon-snow|Jon Snow]] has been elected Lord Commander and must deal with [[stannis-baratheon|Stannis]], the wildlings, the red priestess [[melisandre|Melisandre]] and the Watch’s hatred of his reforms. He lets thousands of free folk through the Wall in exchange for their oaths, borrows money from the Iron Bank, and sends [[samwell-tarly|Samwell Tarly]] to Oldtown to become a maester. Stannis, advised by Melisandre and the Iron Bank’s envoy Tycho Nestoris, marches on [[winterfell|Winterfell]], where [[roose-bolton|Roose Bolton]] and his legitimised bastard [[ramsay-bolton|Ramsay]] hold the North.',
        'In Winterfell, Theon — broken into the creature called Reek — lives in terror of Ramsay, who has married Jeyne Poole, [[sansa-stark|Sansa]]’s friend, dressed up as Arya Stark. With the help of the wildling spearwives sent by Jon, Theon escapes with Jeyne, and they reach Stannis’s snowbound camp, where Asha finds her brother. Jon sends Mance Rayder to rescue “Arya”; Ramsay responds with the **pink letter**, claiming Stannis is dead and demanding his bride back. Jon’s plan to march on Winterfell splits the Watch, and at the end of the book Bowen Marsh and other stewards stab him beneath the Wall.',
      ]},
      { h: 'The east and the dragons', p: [
        'In Essos, Daenerys has taken [[meereen|Meereen]] and is learning to rule, though the city is besieged by the Yunkai’i and harried by the Sons of the Harpy. She marries the Meereenese noble Hizdahr zo Loraq to make peace and reopens the fighting pits; at Daznak’s Pit, Drogon returns in a storm of fire, and Dany climbs on his back and flies away. In her absence, [[barristan-selmy|Barristan Selmy]] seizes Hizdahr and prepares for war, while [[quentyn-martell|Quentyn Martell]] dies trying to steal Viserion and Rhaegal. Tyrion Lannister, smuggled out of Westeros and then captured by Jorah Mormont, lands in Meereen’s orbit with the Second Sons.',
        'Elsewhere in the south, [[cersei-lannister|Cersei]] awaits trial by combat with Ser Robert Strong as her champion; [[jaime-lannister|Jaime]] rides in the riverlands until Brienne comes to him with her terrible task; and a Targaryen claimant, supported by the Golden Company, lands in the Stormlands. The book ends with Jon stabbed beneath the Wall, Dany alone on the Dothraki sea, and the epilogue’s murder of Grand Maester Pycelle and Ser Kevan Lannister by [[varys|Varys]], who declares that his chosen king is coming home. The next volume, The Winds of Winter, remains unfinished.',
      ]},
    ],
    facts: [['POVs', 'Jon, Tyrion, Daenerys, Theon, Davos, Bran, Arya, Asha, Victarion, Quentyn, Barristan, Melisandre, Jaime, Cersei and others'], ['Notable chapters', 'Daznak’s Pit; Jon’s stabbing; Theon and Jeyne’s escape; the pink letter; the epilogue of Varys'], ['Ends with', 'Jon stabbed by his brothers; Dany flying with Drogon; Varys killing Kevan and Pycelle']],
    related: ['jon-snow', 'daenerys-targaryen', 'tyrion-lannister', 'stannis-baratheon', 'ramsay-bolton', 'book-feast-for-crows'],
  },
];
