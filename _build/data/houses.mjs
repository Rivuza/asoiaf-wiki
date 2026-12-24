// Houses of Westeros — great houses and notable lesser houses.
// Inline markup: **bold**, *italic*, [[slug]] / [[slug|label]] wiki links.

export const houses = [
  // ───────────────────────────── GREAT HOUSES ─────────────────────────────
  {
    slug: 'house-stark', name: 'House Stark', epithet: 'House Stark of Winterfell', tier: 'great',
    region: 'The North', seat: 'Winterfell', words: 'Winter is coming',
    sigil: 'A grey direwolf on an ice-white field', founded: 'Age of Heroes',
    titles: 'Kings in the North (formerly), Lords of Winterfell, Wardens of the North',
    crest: { field: '#e9ecef', field2: '#c3cad2', charge: '#565b63', border: '#7a828c', icon: 'direwolf' },
    summary: 'The Kings of Winter, the Wardens of the North, and the beating heart of the North for eight thousand years. House Stark rules from Winterfell with the words “Winter is coming” and the watchful sigil of a direwolf.',
    sections: [
      { h: 'Lords of the North', p: [
        'House Stark is one of the oldest and most storied lines in Westeros. Its legends claim descent from Bran the Builder, the First Man who raised both Winterfell and [[the-wall|the Wall]] in the Long Night, and for millennia the Starks ruled as the **Kings in the North**, warring with the Boltons, the Andals and the wildlings before the last King in the North, Torrhen Stark, knelt before Aegon the Conqueror rather than see his host burned. As Lords of Winterfell and Wardens of the North they became the realm’s shield against every threat beyond the Wall.',
        'The Starks keep the [[religions|old gods]] of the First Men and the godswood of Winterfell, at the heart of which grows a weirwood tree with a solemn carved face. The blood of the First Men runs thick in their veins: the children of recent generations have been born with the grey eyes and brown hair of the North, and each new generation of Stark children found a direwolf pup to raise.',
      ]},
      { h: 'Rebellion and ruin', p: [
        'Lord Rickard Stark had four children: Brandon, [[eddard-stark|Eddard]], [[lyanna-stark|Lyanna]] and [[benjen-stark|Benjen]]. When Lyanna was carried off by Crown Prince [[rhaegar-targaryen|Rhaegar Targaryen]] and Rickard and Brandon were murdered by the Mad King [[aerys-ii-targaryen|Aerys II]], Eddard joined [[robert-baratheon|Robert Baratheon]] in the rebellion that ended the Targaryen dynasty. He brought home a bastard son, [[jon-snow|Jon Snow]], and a burden of promises to his sister he never spoke of.',
        'For fifteen years Ned and [[catelyn-stark|Catelyn Tully]] raised six children — [[robb-stark|Robb]], [[sansa-stark|Sansa]], [[arya-stark|Arya]], [[bran-stark|Bran]], [[rickon-stark|Rickon]] and Jon — in a peace broken when Robert named Ned his Hand. Ned’s pursuit of the truth about [[joffrey-baratheon|Joffrey]]’s parentage cost him his head on the steps of the Great Sept of Baelor. His son Robb was crowned the **Young Wolf** and won every battle he fought, but the [[house-frey|Freys]] and [[house-bolton|Boltons]] murdered him at the Red Wedding.',
      ]},
      { h: 'The North remembers', p: [
        'After the Red Wedding, the Boltons hold Winterfell under [[roose-bolton|Roose Bolton]] and his son [[ramsay-bolton|Ramsay]], while the surviving Starks are scattered across the world: Sansa hidden in the Vale as Petyr Baelish’s bastard daughter Alayne, Arya training among the Faceless Men in [[braavos]], Bran journeying beyond the Wall to become a greenseer, Rickon hidden on Skagos with Osha, and Jon risen to Lord Commander of the [[nights-watch|Night’s Watch]].',
        'Yet the North does not forget. Bannermen such as [[house-manderly|Wyman Manderly]], the mountain clans and the Mormonts of Bear Island nurse their hatred of the Boltons and the Freys in secret, and [[stannis-baratheon|Stannis Baratheon]] has come north to win them. The Stark words are a warning, but the old saying of the North is a promise: *the North remembers.*',
      ]},
    ],
    members: ['Eddard Stark', 'Catelyn Stark', 'Robb Stark', 'Sansa Stark', 'Arya Stark', 'Bran Stark', 'Rickon Stark', 'Jon Snow', 'Benjen Stark', 'Lyanna Stark'],
    related: ['winterfell', 'the-wall', 'house-bolton', 'house-tully', 'robb-stark', 'eddard-stark'],
  },
  {
    slug: 'house-lannister', name: 'House Lannister', epithet: 'House Lannister of Casterly Rock', tier: 'great',
    region: 'The Westerlands', seat: 'Casterly Rock', words: 'Hear me roar!',
    sigil: 'A golden lion on a crimson field', founded: 'Age of Heroes',
    titles: 'Kings of the Rock (formerly), Lords of Casterly Rock, Wardens of the West, Lords Paramount of the Westerlands',
    crest: { field: '#b3122b', field2: '#7a0b1d', charge: '#f2c14e', border: '#f2c14e', icon: 'lion' },
    summary: 'The wealthiest house in the Seven Kingdoms, rulers of the Westerlands from the Rock and the power behind the Iron Throne. House Lannister pays its debts in gold and in blood, and its roar is heard across the world.',
    sections: [
      { h: 'Rich as a Lannister', p: [
        'House Lannister descends from Lann the Clever, a trickster of the Age of Heroes who is said to have swindled Casterly Rock from the Casterlys, and his heirs ruled the Westerlands as Kings of the Rock until Loren Lannister knelt to Aegon the Conqueror. The gold mines beneath [[casterly-rock|Casterly Rock]] made the Lannisters the richest family in Westeros, and their unofficial saying — *a Lannister always pays his debts* — is a promise and a threat in equal measure.',
        'The house was shaped by Lord [[tywin-lannister|Tywin Lannister]], who as a young man extinguished the upstart Reynes and Tarbecks and made his name a byword for ruthless brilliance. As Hand to King [[aerys-ii-targaryen|Aerys II]] he governed the realm for twenty years, and when the Mad King’s crimes grew unbearable he sacked King’s Landing and presented the bodies of Rhaegar’s children to the new king, [[robert-baratheon|Robert Baratheon]]. His daughter [[cersei-lannister|Cersei]] became Robert’s queen; his son [[jaime-lannister|Jaime]] joined the Kingsguard.',
      ]},
      { h: 'The great game', p: [
        'For most of the [[war-of-the-five-kings|War of the Five Kings]], the Lannisters outlasted their enemies through Tywin’s strategy: alliances with the [[house-tyrell|Tyrells]] and the [[house-frey|Freys]], the defeat of [[stannis-baratheon|Stannis]] on the Blackwater, and the murders of [[robb-stark|Robb Stark]] and his mother at the Red Wedding. But Tywin’s own children were his undoing. Jaime, the Kingslayer, lost his sword hand and began to look for something more than Cersei’s approval; Cersei’s misrule as Queen Regent wrecked her son’s kingdom and saw her stripped and paraded through the streets of [[kings-landing|King’s Landing]] in penance; and [[tyrion-lannister|Tyrion]], the son Tywin could never forgive, killed him with a crossbow bolt in the Tower of the Hand before fleeing into exile.',
        'With Tyrion gone and Tywin dead, the family’s future rests on Cersei’s surviving children — the boy-king [[tommen-baratheon|Tommen]] and Princess [[myrcella-baratheon|Myrcella]] in Dorne — and on Jaime, who walked away from his sister’s summons. Cersei has found a monstrous champion for her coming trial in Ser [[gregor-clegane|Robert Strong]], and her uncle Kevan Lannister is dead at the hands of [[varys|Varys]]. The lions still hold [[kings-landing|King’s Landing]], though the gold is running out and the debts are coming due.',
      ]},
    ],
    members: ['Tywin Lannister', 'Cersei Lannister', 'Jaime Lannister', 'Tyrion Lannister', 'Kevan Lannister', 'Joffrey Baratheon', 'Tommen Baratheon', 'Myrcella Baratheon'],
    related: ['casterly-rock', 'kings-landing', 'tywin-lannister', 'tyrion-lannister', 'cersei-lannister', 'jaime-lannister'],
  },
  {
    slug: 'house-targaryen', name: 'House Targaryen', epithet: 'House Targaryen, the Dragonlords', tier: 'great',
    region: 'The Crownlands (formerly Valyria)', seat: 'Dragonstone', words: 'Fire and blood',
    sigil: 'A three-headed red dragon on a black field', founded: 'Before the Doom of Valyria',
    titles: 'Kings of the Andals, the Rhoynar and the First Men, Lords of the Seven Kingdoms (deposed), Princes of Dragonstone',
    crest: { field: '#17161a', field2: '#2b0c10', charge: '#c81d25', border: '#c81d25', icon: 'dragonhead' },
    summary: 'The last of the Valyrian dragonlords, who forged the Seven Kingdoms with dragonfire and ruled from the Iron Throne for nearly three centuries. Fire and blood are their words, and the last of their line is Daenerys Stormborn, Mother of Dragons.',
    sections: [
      { h: 'From Valyria to Dragonstone', p: [
        'House Targaryen was a minor dragonlord family of the Valyrian Freehold when Aenar Targaryen, warned by his daughter Daenys the Dreamer of the coming [[doom-of-valyria|Doom of Valyria]], sold his holdings and took his kin, dragons and slaves to Dragonstone. Twelve years later Valyria was shattered in fire and ash, and the Targaryens alone of the great dragonlords survived.',
        'A century after the Doom, Aegon the Conqueror landed at the mouth of the Blackwater with his sister-wives Visenya and Rhaenys and their three dragons, [[aegons-conquest|conquering six of the Seven Kingdoms]] and burning Harren the Black in Harrenhal. He forged the Iron Throne from a thousand captured swords and made [[kings-landing|King’s Landing]] his capital. The dynasty’s high point was the reign of Jaehaerys I the Conciliator, and its nadir the [[dance-of-the-dragons|Dance of the Dragons]], the civil war between half-siblings that devoured most of the family’s dragons.',
      ]},
      { h: 'The fall and the last dragon', p: [
        'The line’s later kings threw away what Jaehaerys had built. Aegon IV the Unworthy legitimised his bastards and planted the seeds of the Blackfyre Rebellions; Summerhall ended in fire; and [[aerys-ii-targaryen|Aerys II the Mad]] turned his court into a slaughterhouse of pyromancers and burnings. When his son [[rhaegar-targaryen|Rhaegar]] carried off [[lyanna-stark|Lyanna Stark]], the rebellion that [[robert-baratheon|Robert Baratheon]] led broke the dragons for good. Rhaegar died on the Trident; [[jaime-lannister|Jaime Lannister]] killed Aerys in the throne room; [[tywin-lannister|Tywin Lannister]]’s men murdered Rhaegar’s wife Elia and his children.',
        'Aerys’s surviving children lived as beggars across the Narrow Sea: [[viserys-targaryen|Viserys]] sold his sister [[daenerys-targaryen|Daenerys]] to Khal [[khal-drogo|Drogo]] for an army and died wearing a crown of molten gold; Dany hatched three dragons at Drogo’s pyre and has since conquered Slaver’s Bay. In the east a young sellsword calling himself Aegon, son of Rhaegar, has landed in Westeros with the Golden Company. Among the family’s scattered heirs are [[aemon-targaryen|Maester Aemon]] of Castle Black and the sorcerer Brynden Rivers, called Bloodraven, who watches from a cave beyond the Wall.',
      ]},
    ],
    members: ['Aegon the Conqueror', 'Aerys II Targaryen', 'Rhaegar Targaryen', 'Viserys Targaryen', 'Daenerys Targaryen', 'Aemon Targaryen', 'Brynden Rivers'],
    related: ['dragonstone', 'daenerys-targaryen', 'aegons-conquest', 'dance-of-the-dragons', 'doom-of-valyria', 'aerys-ii-targaryen'],
  },
  {
    slug: 'house-baratheon', name: 'House Baratheon', epithet: 'House Baratheon of Storm’s End', tier: 'great',
    region: 'The Stormlands', seat: 'Storm’s End', words: 'Ours is the fury',
    sigil: 'A crowned black stag on a golden field', founded: '1 AC, after Aegon’s Conquest',
    titles: 'Kings of the Andals, the Rhoynar and the First Men (Robert I, Stannis I and Renly I claimed), Lords of Storm’s End, Lords of Dragonstone',
    crest: { field: '#e6b422', field2: '#c38a0e', charge: '#151311', border: '#151311', icon: 'staghead' },
    summary: 'The youngest of the great houses, founded by Orys Baratheon on the storm king’s seat and raised to royalty by Robert’s Rebellion. Their fury shattered the dragon dynasty, and their rival claimants nearly tore the realm apart.',
    sections: [
      { h: 'The youngest great house', p: [
        'Orys Baratheon, a companion and rumoured bastard brother of Aegon the Conqueror, slew the last Storm King, Argilac the Arrogant, and took his castle and his daughter. From Storm’s End — a fortress so strong that no storm has ever breached it — the Baratheons ruled the Stormlands as loyal lords of the dragons for three hundred years. Their words, *Ours is the fury*, fit a family known for hot tempers, huge frames and the black hair that marks every true Baratheon.',
        '[[robert-baratheon|Robert Baratheon]], Lord of Storm’s End, was the charismatic hammer of the rebellion against [[aerys-ii-targaryen|Aerys II]], winning the throne by right of conquest when he killed [[rhaegar-targaryen|Rhaegar Targaryen]] at the Trident. His brothers were cut from very different cloth: [[stannis-baratheon|Stannis]], grim and dutiful, held Dragonstone and won at Fair Isle; [[renly-baratheon|Renly]], charming and vain, was given Storm’s End and made Master of Laws.',
      ]},
      { h: 'The fury divided', p: [
        'Robert’s death on a boar hunt began the [[war-of-the-five-kings|War of the Five Kings]]. Stannis claimed the Iron Throne by law, exposing that [[joffrey-baratheon|Joffrey]], [[tommen-baratheon|Tommen]] and [[myrcella-baratheon|Myrcella]] were fathered by [[jaime-lannister|Jaime Lannister]] and not by Robert; Renly claimed it by the love of the [[house-tyrell|Tyrells]] and their swords, and was murdered by a shadow conjured by [[melisandre|Melisandre]]. Stannis lost his fleet on the Blackwater, broke the wildlings at the Wall to save the [[nights-watch|Night’s Watch]], and marched north into the snows to win the North and take Winterfell.',
        'Robert’s bastards scattered across the realm — the smith’s apprentice Gendry, the highborn Edric Storm, Mya Stone in the Vale, and others — are living proof of the queen’s treachery. Stannis’s daughter Shireen, scarred by greyscale, remains at Castle Black with her mother, while Stannis’s red priests and the fires of R’hllor have won him as many enemies as followers.',
      ]},
    ],
    members: ['Robert Baratheon', 'Stannis Baratheon', 'Renly Baratheon', 'Shireen Baratheon', 'Joffrey Baratheon', 'Tommen Baratheon', 'Myrcella Baratheon', 'Davos Seaworth'],
    related: ['dragonstone', 'kings-landing', 'robert-baratheon', 'stannis-baratheon', 'renly-baratheon', 'davos-seaworth'],
  },
  {
    slug: 'house-greyjoy', name: 'House Greyjoy', epithet: 'House Greyjoy of Pyke', tier: 'great',
    region: 'The Iron Islands', seat: 'Pyke', words: 'We do not sow',
    sigil: 'A golden kraken on a black field', founded: 'After the Ironborn kings were chosen, following the death of Harren the Black',
    titles: 'Lord Reapers of Pyke, Kings of the Iron Islands, Lords Paramount of the Iron Islands',
    crest: { field: '#141414', field2: '#2a2416', charge: '#d4a437', border: '#d4a437', icon: 'giantsquid' },
    summary: 'The ironborn of the grey isles are raiders, reavers and worshippers of the Drowned God, and House Greyjoy rules them from the sea-girt castle of Pyke. Their words — We do not sow — declare that they take what they want.',
    sections: [
      { h: 'The Old Way', p: [
        'The Ironborn claim descent from the Grey King, a legendary ruler who is said to have married a mermaid and worn a robe of woven seaweed. After Aegon’s Conquest ended the Hoare kings, the ironborn chose Vickon Greyjoy of Pyke as their lord, and the Greyjoys have ruled the Iron Islands ever since. Their gods are the Drowned God and his enemy the Storm God, their priests remember the Old Way of reaving, and their thralls and salt wives are the spoils of a way of life the mainland has never stomached.',
        'Quellon Greyjoy, who ruled during Robert’s reign, tried to bring the Ironborn into the wider realm through trade, law and maestercraft. His sons had other ideas. [[balon-greyjoy|Balon Greyjoy]] rebelled against [[robert-baratheon|Robert]] and was crushed — his eldest sons dying in the fighting — and his remaining son [[theon-greyjoy|Theon]] was taken to Winterfell as a ward and hostage of [[eddard-stark|Eddard Stark]].',
      ]},
      { h: 'The kraken’s war', p: [
        'When the War of the Five Kings broke out, Balon declared himself King of the Iron Islands once more and sent the ironborn against the North. Theon seized Winterfell and lost it again along with his name; Balon died in a fall from a bridge at Pyke, and the **kingsmoot** chose his exiled brother [[euron-greyjoy|Euron Crow’s Eye]] as the new king over his daughter [[asha-greyjoy|Asha]] and brother Victarion. Euron has taken the Shield Islands at the mouth of the Mander, sent Victarion across the world with the dragon horn and a fleet, and dreams of wedding [[daenerys-targaryen|Daenerys Targaryen]].',
        'Theon, tortured into the creature called Reek by [[ramsay-bolton|Ramsay Bolton]], helped the false Arya escape Winterfell and has fallen into the hands of [[stannis-baratheon|Stannis]]; Asha was captured at Deepwood Motte and rides in Stannis’s host. Euron’s priestly brother Aeron preaches against him, and the ironborn mission to fetch the dragon queen may bring them fire instead of glory.',
      ]},
    ],
    members: ['Balon Greyjoy', 'Euron Greyjoy', 'Victarion Greyjoy', 'Aeron Greyjoy', 'Asha Greyjoy', 'Theon Greyjoy'],
    related: ['theon-greyjoy', 'euron-greyjoy', 'asha-greyjoy', 'balon-greyjoy', 'house-stark'],
  },
  {
    slug: 'house-tully', name: 'House Tully', epithet: 'House Tully of Riverrun', tier: 'great',
    region: 'The Riverlands', seat: 'Riverrun', words: 'Family, Duty, Honor',
    sigil: 'A leaping trout on a field of blue and red', founded: 'Age of Heroes',
    titles: 'Lords of Riverrun, Lords Paramount of the Trident',
    crest: { field: '#1f4e79', field2: '#173b5c', charge: '#c0392b', border: '#c0392b', icon: 'fish' },
    summary: 'Lords of Riverrun and masters of the riverlands, raised to greatness when Edmyn Tully turned against Harren the Black for Aegon the Conqueror. Their words — Family, Duty, Honor — bind them to a realm that has been the battlefield of every war.',
    sections: [
      { h: 'The riverlords', p: [
        'House Tully held Riverrun as minor riverlords under the tyranny of Harren the Black, until Lord Edmyn Tully was the first to forsake Harren for Aegon Targaryen. As reward, Aegon made house Tully Lords Paramount of the Trident, and they have ruled the quarrelsome riverlords ever since. Their castle, [[riverrun|Riverrun]], sits at the fork of the Tumblestone and the Red Fork and can flood its own walls to become an island.',
        'Lord Hoster Tully was a shrewd and ambitious lord. He married his daughters [[catelyn-stark|Catelyn]] and Lysa into the great houses Stark and [[house-arryn|Arryn]], his son [[edmure-tully|Edmure]] was long unwed, and his brother [[brynden-tully|Ser Brynden]], called the Blackfish, was a famed soldier who refused Hoster’s matchmaking. Hoster was ailing when the War of the Five Kings began, and died of grief and illness while his world collapsed.',
      ]},
      { h: 'The ruin of the riverlands', p: [
        'Few regions suffered more in the [[war-of-the-five-kings|War of the Five Kings]] than the riverlands. [[tywin-lannister|Tywin Lannister]]’s foragers ravaged the country, [[gregor-clegane|Gregor Clegane]] burned villages from the God’s Eye to the Red Fork, and [[robb-stark|Robb Stark]] marched to save Riverrun from siege. Edmure won a small victory at Stone Mill, then was lured into marriage with Roslin Frey at the Red Wedding and taken captive when his family and allies were slaughtered.',
        'Catelyn was murdered at the Twins and returned as the vengeful Lady Stoneheart. [[riverrun|Riverrun]] was besieged by the [[house-frey|Freys]] and Lannisters and held by the Blackfish until Edmure yielded the castle to save his unborn child; the Blackfish’s fate remains uncertain. Petyr Baelish was named Lord Paramount of the Trident, though the riverlords have no love for him. The Tullys are scattered, but their words have not been forgotten.',
      ]},
    ],
    members: ['Hoster Tully', 'Catelyn Stark', 'Lysa Arryn', 'Edmure Tully', 'Brynden Tully'],
    related: ['riverrun', 'edmure-tully', 'brynden-tully', 'catelyn-stark', 'house-stark', 'house-frey'],
  },
  {
    slug: 'house-tyrell', name: 'House Tyrell', epithet: 'House Tyrell of Highgarden', tier: 'great',
    region: 'The Reach', seat: 'Highgarden', words: 'Growing strong',
    sigil: 'A golden rose on a green field', founded: 'Age of Heroes (as stewards), Great House since 1 AC',
    titles: 'Lords of Highgarden, Lords Paramount of the Mander, Defenders of the Marches, High Marshals of the Reach',
    crest: { field: '#1f6b3a', field2: '#154c29', charge: '#f0c04a', border: '#f0c04a', icon: 'rose' },
    summary: 'The lords of the fertile Reach, rulers of Highgarden and the most populous and prosperous region of the Seven Kingdoms. House Tyrell grows strong on chivalry, roses and careful alliances.',
    sections: [
      { h: 'Stewards of the Reach', p: [
        'Unlike most great houses, the Tyrells are not descended from ancient kings. They rose as stewards to the Gardener Kings of the Reach, and when King Mern IX burned with his host at the Field of Fire, Harlen Tyrell yielded [[highgarden|Highgarden]] to Aegon the Conqueror and was rewarded with the castle and the lordship of the Reach. The Reach is the heart of Westerosi chivalry and the breadbasket of the realm, and its lords have never quite forgotten that their bannermen, such as the Hightowers of Oldtown and the Tarlys of Horn Hill, can boast blood as old as any in the land.',
        'Lord Mace Tyrell is good-natured, pompous and hungry for glory; his mother [[olenna-tyrell|Olenna]], the famous **Queen of Thorns**, is the sharpest wit and most dangerous plotter in the family. His children are [[margaery-tyrell|Margaery]], who has wed three kings; [[loras-tyrell|Loras]], the Knight of Flowers; Garlan the Gallant; and Willas, the heir, whose crippled leg keeps him at home.',
      ]},
      { h: 'Kingmakers of the war', p: [
        'When the War of the Five Kings began, the Tyrells backed [[renly-baratheon|Renly Baratheon]], whose marriage to Margaery would have made her queen. Renly’s murder left them stranded until [[petyr-baelish|Petyr Baelish]] brokered an alliance with the Lannisters: Margaery wed the young king, and the Tyrell host helped win the Battle of the Blackwater. Olenna, however, had no intention of letting her granddaughter marry [[joffrey-baratheon|Joffrey]]; at the Purple Wedding the king died choking on poisoned wine, and Sansa Stark fled the city with Baelish’s help.',
        'Margaery instead married the gentle boy-king [[tommen-baratheon|Tommen]], while Cersei Lannister schemed to destroy her and armed the Faith Militant that would later imprison her. At the end of the books the Tyrells remain the greatest counterweight to the Lannisters in [[kings-landing|King’s Landing]]; Loras was grievously wounded at Dragonstone, and Mace and the Reach’s armies are the key to who rules the south.',
      ]},
    ],
    members: ['Mace Tyrell', 'Olenna Tyrell', 'Alerie Hightower', 'Willas Tyrell', 'Garlan Tyrell', 'Loras Tyrell', 'Margaery Tyrell'],
    related: ['highgarden', 'olenna-tyrell', 'margaery-tyrell', 'loras-tyrell', 'mace-tyrell', 'kings-landing'],
  },
  {
    slug: 'house-arryn', name: 'House Arryn', epithet: 'House Arryn of the Eyrie', tier: 'great',
    region: 'The Vale of Arryn', seat: 'The Eyrie (winter seat: the Gates of the Moon)', words: 'As high as honor',
    sigil: 'A white falcon and crescent moon on a sky-blue field', founded: 'Age of Heroes',
    titles: 'Kings of the Mountain and the Vale (formerly), Lords of the Eyrie, Defenders of the Vale, Wardens of the East',
    crest: { field: '#3d8fd1', field2: '#2a6ca6', charge: '#f4f1e8', border: '#f4f1e8', icon: 'falconmoon' },
    summary: 'The proud Andal kings of the Vale, whose sky-cell castle the Eyrie is famed as impregnable. House Arryn guards the Mountains of the Moon and, under the sickly Robert Arryn and his Protector Petyr Baelish, has kept out of the war — so far.',
    sections: [
      { h: 'The Winged Knight', p: [
        'House Arryn claims descent from the Winged Knight, a hero of the Age of Heroes said to have flown to the top of the Giant’s Lance upon a falcon, and from Artys Arryn, who drove the First Men from the Vale. The Arryns ruled as Kings of the Mountain and the Vale until the last king’s son, a boy who loved falconry, bent the knee to Visenya Targaryen in exchange for a ride on her dragon. The [[the-eyrie|Eyrie]] is small and elegant, perched high on the shoulder of the Giant’s Lance and reachable only by a treacherous mountain path and three waycastles.',
        'Jon Arryn was a father figure to both [[eddard-stark|Eddard Stark]] and [[robert-baratheon|Robert Baratheon]], and his refusal to hand them over to [[aerys-ii-targaryen|Aerys II]] helped spark [[roberts-rebellion|Robert’s Rebellion]]. He served as Hand of the King for fourteen years, married [[lysa-arryn|Lysa Tully]], and was poisoned before the events of the first book — a murder pinned on the Lannisters but plotted by Lysa and Petyr Baelish.',
      ]},
      { h: 'The Vale stands apart', p: [
        'Under Lysa’s regency the Vale stayed neutral through the [[war-of-the-five-kings|War of the Five Kings]], its mountains sealed and its knights gnashing their teeth for action. Lysa’s son, the sickly and spoiled Robert “Sweetrobin” Arryn, is Lord of the Eyrie; after Lysa was pushed through the Moon Door by [[petyr-baelish|Petyr Baelish]], Baelish became Lord Protector and took Sansa Stark into the Vale as his bastard daughter Alayne.',
        'Baelish’s plan is to wed Alayne to Harrold Hardyng, the sickly boy’s heir, and to unveil her as Sansa Stark once the North is ripe for the taking. The powerful lords of the Vale — Yohn Royce, Anya Waynwood, Horton Redfort and others — distrust the upstart Baelish, and winter has closed the mountain passes. For now the Vale is the only kingdom untouched by war, and a trap waiting to be sprung.',
      ]},
    ],
    members: ['Jon Arryn', 'Lysa Arryn', 'Robert Arryn', 'Harrold Hardyng', 'Yohn Royce'],
    related: ['the-eyrie', 'jon-arryn', 'lysa-arryn', 'robert-arryn', 'petyr-baelish', 'sansa-stark'],
  },
  {
    slug: 'house-martell', name: 'House Martell', epithet: 'House Martell of Sunspear', tier: 'great',
    region: 'Dorne', seat: 'Sunspear', words: 'Unbowed, Unbent, Unbroken',
    sigil: 'A red sun pierced by a golden spear on an orange field', founded: 'Age of Heroes (Nymeria’s coming)',
    titles: 'Princes of Dorne, Lords of Sunspear',
    crest: { field: '#d97b1f', field2: '#b3520f', charge: '#8c1c1c', border: '#f0c04a', icon: 'sunspear' },
    summary: 'The ruling princes of Dorne, the land of sand, blood and bitter memory. Alone among the Seven Kingdoms the Dornish resisted Aegon’s dragons, and alone they still nurse the wrongs done to them by the Iron Throne.',
    sections: [
      { h: 'Unbowed, Unbent, Unbroken', p: [
        'Dorne was never truly conquered by the dragons. When [[aegons-conquest|Aegon’s Conquest]] came, Princess Meria Martell — the **Yellow Toad** — refused to fight or yield, and her people melted into the deserts and mountains until the Targaryens withdrew. Only centuries later did Prince Maron Martell wed Daenerys Targaryen and bring Dorne into the realm, under the terms of the Dornish marriage alliance that let Dorne keep its own laws and royal style.',
        'House Martell descends from the Rhoynar princess Nymeria, who burned her ten thousand ships and wed Mors Martell, and Dornish law holds that the eldest child inherits regardless of sex. The Dornish are a hot-blooded, sensual and vengeful people, and their princes have long memories. [[doran-martell|Doran Martell]], gout-ridden and patient, rules from the Water Gardens and [[sunspear|Sunspear]] as a man weaker men mistake for weak.',
      ]},
      { h: 'Vengeance for Elia', p: [
        'During [[roberts-rebellion|Robert’s Rebellion]], Rhaegar Targaryen’s Dornish wife Elia Martell and her children were butchered in the Sack of King’s Landing while [[tywin-lannister|Tywin Lannister]]’s men stood by, and no one paid for it. Doran’s brother [[oberyn-martell|Oberyn]], the Red Viper, spent years plotting vengeance and died in trial by combat against Ser [[gregor-clegane|Gregor Clegane]], whose skull he crushed even as the Mountain smashed his own.',
        'Doran has worked in secret for a Targaryen restoration: his daughter [[arianne-martell|Arianne]] tried to crown [[myrcella-baratheon|Myrcella]] as queen and was imprisoned for it; his son [[quentyn-martell|Quentyn]] sailed to [[meereen|Meereen]] to woo [[daenerys-targaryen|Daenerys]] and was burned to death by her dragons. The Sand Snakes — Oberyn’s bastard daughters — and Ellaria Sand thirst for war, and Prince Doran has finally begun to move his pieces. Dorne is the last kingdom yet to feel the fire of the [[war-of-the-five-kings|War of the Five Kings]], but its vengeance is only deferred.',
      ]},
    ],
    members: ['Doran Martell', 'Oberyn Martell', 'Elia Martell', 'Arianne Martell', 'Quentyn Martell', 'Trystane Martell', 'Ellaria Sand', 'The Sand Snakes'],
    related: ['sunspear', 'doran-martell', 'oberyn-martell', 'arianne-martell', 'quentyn-martell', 'house-targaryen'],
  },

  // ───────────────────────────── NOTABLE LESSER HOUSES ─────────────────────────────
  {
    slug: 'house-bolton', name: 'House Bolton', epithet: 'House Bolton of the Dreadfort', tier: 'minor',
    region: 'The North', seat: 'The Dreadfort', words: 'Our blades are sharp',
    sigil: 'A flayed man on a pale pink field', founded: 'Age of Heroes',
    titles: 'Lords of the Dreadfort, Wardens of the North (claimed under Roose Bolton)',
    crest: { field: '#e3b7c1', field2: '#c98a99', charge: '#7a1424', border: '#7a1424', icon: 'boneknife' },
    summary: 'The ancient, cruel lords of the Dreadfort, once Red Kings who warred with the Starks and hung the skins of their enemies from their battlements. Under Roose Bolton they betrayed the Young Wolf at the Red Wedding and now hold the North by treachery.',
    sections: [
      { h: 'The Red Kings and the leech lord', p: [
        'The Boltons were Kings of the Dreadfort before the Starks subdued them, and their sigil — a flayed man — recalls the days when they wore the skins of defeated Starks as cloaks. Even after bending the knee, the Boltons remained the most feared of the northern bannermen. [[roose-bolton|Roose Bolton]] earned the name **the Leech Lord** for the leeches he applied to his body, and for his habit of speaking softly while doing terrible things.',
        'Roose served as [[robb-stark|Robb Stark]]’s bannerman in the [[war-of-the-five-kings|War of the Five Kings]], but secretly took [[jaime-lannister|Jaime Lannister]]’s side and was granted the Wardenship of the North for betraying his king. At the Twins he drove his dagger through Robb’s heart under the words *Jaime Lannister sends his regards*. For his reward [[tywin-lannister|Tywin]] gave him the fake Arya Stark — [[arya-stark|Arya]]’s friend Jeyne Poole — to wed his bastard son [[ramsay-bolton|Ramsay]].',
      ]},
      { h: 'Bolton rule', p: [
        'Roose’s legitimised bastard Ramsay, once a torturer called Reek, is now Lord of the Hornwood and Ramsay Bolton, known for his hunts of terrified girls and the brutal flayings he calls sport. Roose married “Arya” and installed himself at [[winterfell|Winterfell]], while [[stannis-baratheon|Stannis Baratheon]] marches through the snow to throw him out and the northern houses wait to choose sides.',
        'The Boltons’ grip rests on fraud and fear: Theon Greyjoy knows the girl is not Arya, the [[house-manderly|Manderlys]] and other Northmen plot in secret, and the letter Ramsay sends to [[jon-snow|Jon Snow]] boasting of Stannis’s defeat and demanding his bride and Reek smells of desperation. Roose’s legitimised bastard Ramsay is a monster, the newborn son he hopes will be his true heir is still a babe in arms, and the northern houses around him wait to choose sides.',
      ]},
    ],
    related: ['roose-bolton', 'ramsay-bolton', 'winterfell', 'house-stark', 'house-frey', 'theon-greyjoy'],
  },
  {
    slug: 'house-frey', name: 'House Frey', epithet: 'House Frey of the Crossing', tier: 'minor',
    region: 'The Riverlands', seat: 'The Twins', words: 'We stand together (traditional; not recorded in the novels)',
    sigil: 'Two blue towers united by a bridge on a silver field', founded: '600 years before Aegon’s Conquest',
    titles: 'Lords of the Crossing',
    crest: { field: '#c8cfd6', field2: '#aeb8c2', charge: '#215a8a', border: '#215a8a', icon: 'castle' },
    summary: 'The upstart lords of the Twins, who grew rich by charging tolls to cross the Green Fork. Under the late, prolific and famously unpleasant Lord Walder they became the most notorious oathbreakers in Westerosi history.',
    sections: [
      { h: 'The Crossing', p: [
        'House Frey is barely six centuries old, raised to lordship by tolls collected from the only bridge across the Green Fork within a hundred leagues. The Twins are two squat, ugly towers joined by a covered bridge, and Walder Frey — **the Late Lord Frey** — has outlived seven wives and sired a small army of children and grandchildren, most of whom he treats with contempt.',
        'Walder came late to [[roberts-rebellion|Robert’s Rebellion]] and late to [[robb-stark|Robb Stark]]’s cause, demanding that Robb marry one of his daughters in exchange for access to the Twins. When Robb broke his promise and married Jeyne Westerling for love, Walder nursed his humiliation in silence.',
      ]},
      { h: 'The Red Wedding', p: [
        'At the Red Wedding, Walder’s family, with the connivance of [[roose-bolton|Roose Bolton]] and [[tywin-lannister|Tywin Lannister]], slaughtered Robb Stark, [[catelyn-stark|Catelyn Stark]], their lords and their armies beneath the guest right — one of the foulest acts in the history of Westeros. Walder now holds [[riverrun|Riverrun]] through his son Emmon, and his grandsons and daughters have been married into half the riverlands. The Freys are widely despised and openly mocked in the Lannister court.',
        'Vengeance has already found the Freys: [[catelyn-stark|Lady Stoneheart]] hangs them from the banks of the rivers and [[house-manderly|Wyman Manderly]] served three of them in a pie to the Boltons’ envoy at White Harbor. At the end of the books the family is fracturing under its own weight, the Twins are cursed, and winter has come for the Late Lord.',
      ]},
    ],
    related: ['walder-frey', 'catelyn-stark', 'robb-stark', 'house-tully', 'house-bolton', 'riverrun'],
  },
  {
    slug: 'house-mormont', name: 'House Mormont', epithet: 'House Mormont of Bear Island', tier: 'minor',
    region: 'The North', seat: 'Bear Island', words: 'Here we stand',
    sigil: 'A black bear standing on a green field', founded: 'Age of Heroes',
    titles: 'Lords of Bear Island',
    crest: { field: '#e6e1cf', field2: '#c2b992', charge: '#141414', border: '#2f5d3a', icon: 'bearhead' },
    summary: 'A poor, proud northern house descended from a Stark king’s daughter and a bear of legend. The Mormonts have given the Night’s Watch a Lord Commander and the Dragon Queen her closest and most troublesome knight.',
    sections: [
      { h: 'The women of Bear Island', p: [
        'Bear Island is a bleak, forested island in the Bay of Ice, so poor that its lords own no gems and dress in wool. House Mormont claims descent from a she-bear that gave a Stark king’s daughter a son, and Bear Island women are raised to fight as readily as the men. The Mormont shield bearing the standing black bear hangs in Winterfell’s Great Hall alongside the other northern houses.',
        '[[jeor-mormont|Jeor Mormont]], the **Old Bear**, was Lord of Bear Island before he took the black and rose to be 998th Lord Commander of the [[nights-watch|Night’s Watch]]. His son [[jorah-mormont|Jorah]] disgraced the house by selling poachers into slavery to feed his Hightower wife, fled into exile, and later became [[daenerys-targaryen|Daenerys]]’s devoted knight. Jeor’s sister Maege and her daughters Dacey, Alysane and Lyanna remain on Bear Island; Dacey was killed at the Red Wedding, and the young Lyanna Mormont answers Stannis’s demand for fealty with the famous reply that Bear Island knows no king but the King in the North, whose name is Stark.',
      ]},
    ],
    related: ['jeor-mormont', 'jorah-mormont', 'the-wall', 'nights-watch', 'house-stark'],
  },
  {
    slug: 'house-tarly', name: 'House Tarly', epithet: 'House Tarly of Horn Hill', tier: 'minor',
    region: 'The Reach', seat: 'Horn Hill', words: 'First in battle',
    sigil: 'A striding huntsman, red, on a green field', founded: 'Age of Heroes',
    titles: 'Lords of Horn Hill',
    crest: { field: '#2f6b46', field2: '#1e4b2e', charge: '#d6452b', border: '#d6452b', icon: 'archer' },
    summary: 'The finest soldiers of the Reach, stern and martially minded lords of Horn Hill. Lord Randyll is one of the realm’s great commanders — and the cruel father who drove his bookish son Samwell to the Wall.',
    sections: [
      { h: 'First in battle', p: [
        'House Tarly is an old and respected Reach house, prouder of its martial record than of its wealth. Lord Randyll Tarly is widely acknowledged as one of the best commanders in the Seven Kingdoms. In his youth he won the Battle of Ashford against [[robert-baratheon|Robert Baratheon]] — the only battle Robert lost during [[roberts-rebellion|Robert’s Rebellion]] — and in the [[war-of-the-five-kings|War of the Five Kings]] he served [[tommen-baratheon|Tommen]] as Master of Laws and led the Reach’s armies in the field with grim efficiency.',
        'Randyll’s heir is the bookish, gentle and overweight [[samwell-tarly|Samwell]], whom his father humiliated and threatened until Sam agreed to take the black. His younger son Dickon and wife Melessa remain at Horn Hill, where Randyll despises his wife’s affection for their disinherited son. Sam’s sister Talla and her sisters are the only Tarlys Sam remembers kindly. In the wider war, Randyll Tarly’s swords and his contempt for his son’s new life may yet bring the two face to face.',
      ]},
    ],
    related: ['samwell-tarly', 'house-tyrell', 'oldtown', 'nights-watch'],
  },
  {
    slug: 'house-clegane', name: 'House Clegane', epithet: 'House Clegane of Clegane’s Keep', tier: 'minor',
    region: 'The Westerlands', seat: 'Clegane’s Keep', words: 'Not recorded in the novels',
    sigil: 'Three black dogs on a pale yellow field', founded: 'About 75 years ago',
    titles: 'Landed knights of House Lannister',
    crest: { field: '#e3b23c', field2: '#c08c1a', charge: '#161616', border: '#161616', icon: 'hound' },
    summary: 'Landed knights in service to Casterly Rock, raised up when a kennelmaster saved Lord Tytos Lannister from a lioness. Their claim to fame is the monstrous brothers Sandor and Gregor, the Hound and the Mountain.',
    sections: [
      { h: 'The Hound and the Mountain', p: [
        'The Cleganes are not an old house. The first Clegane was a kennelmaster in service to [[tywin-lannister|Tywin]]’s father Lord Tytos; he lost a leg and three dogs saving Tytos from a lioness, and was granted lands, a keep and the three dogs he wears on his arms. His descendants grew strong and brutish, and the current generation produced two of the most feared men in Westeros.',
        'Ser [[gregor-clegane|Gregor Clegane]], the Mountain That Rides, is a giant of awful strength and worse cruelty who murdered his own father and sister and served [[tywin-lannister|Tywin]] as his pet monster during the war, burning the riverlands from the God’s Eye to the Red Fork. [[sandor-clegane|Sandor Clegane]], his younger brother, is the Hound: half his face was burned in a childhood accident involving Gregor and a brazier, and he hates fire, songs and knights — although he served as [[joffrey-baratheon|Joffrey]]’s sworn shield and Kingsguard.',
      ]},
    ],
    related: ['sandor-clegane', 'gregor-clegane', 'house-lannister', 'brienne-of-tarth', 'arya-stark'],
  },
  {
    slug: 'house-hightower', name: 'House Hightower', epithet: 'House Hightower of Oldtown', tier: 'minor',
    region: 'The Reach', seat: 'Hightower (the Tower of the Hightower, Oldtown)', words: 'We light the way',
    sigil: 'A stepped white tower crowned with fire on a smoke-grey field', founded: 'Age of Heroes (as kings)',
    titles: 'Lords of Oldtown, Lords of the Hightower, hereditary Masters of the Citadel',
    crest: { field: '#6b7680', field2: '#48525b', charge: '#f3e3c3', border: '#f3e3c3', icon: 'lighthouse' },
    summary: 'The rulers of Oldtown, the oldest and second-largest city in Westeros, and keepers of the great beacon that burns atop the Hightower. Their daughters have married Kings and their sons have been High Septon and Hand of the King.',
    sections: [
      { h: 'The beacon of Oldtown', p: [
        'House Hightower is as old as any family in Westeros and older than most, ruling [[oldtown|Oldtown]] from a massive stepped tower whose top holds a beacon that has never gone dark in living memory. They were kings until King Uthor’s daughter married the Andal king, and later lords who sat out the Dance of the Dragons for a time behind their walls before declaring for the blacks. Their power rests on trade, the Starry Sept and the [[orders-and-societies|Citadel]], the home of the maesters, which lies in Oldtown.',
        'The current Lord Leyton Hightower has not left his tower in more than a decade, surrounded by his daughters and his eldest, Malora Haunted, while his sons and grandsons manage the city. Ser Gerold Hightower, the White Bull, was Lord Commander of the Kingsguard to [[aerys-ii-targaryen|Aerys II]] and died at the Tower of Joy. Randyll Tarly’s wife Alerie is Leyton’s daughter, which links the Hightowers to [[house-tyrell|Highgarden]] — a link made urgent now that [[euron-greyjoy|Euron Greyjoy]] has taken the Shield Islands and threatens the Mander.',
      ]},
    ],
    related: ['oldtown', 'orders-and-societies', 'samwell-tarly', 'house-tyrell', 'euron-greyjoy'],
  },
  {
    slug: 'house-dayne', name: 'House Dayne', epithet: 'House Dayne of Starfall', tier: 'minor',
    region: 'Dorne', seat: 'Starfall', words: 'Not recorded in the novels',
    sigil: 'A white sword and falling white star on a lilac field', founded: 'Age of Heroes (tradition)',
    titles: 'Lords of Starfall, Sword of the Morning (a title borne by a worthy knight)',
    crest: { field: '#6b5b8e', field2: '#4c3f6b', charge: '#f5f0e6', border: '#f5f0e6', icon: 'comet' },
    summary: 'An ancient Dornish house of First Men descent, keepers of Dawn — a sword forged from the heart of a fallen star. Their most famous son, Ser Arthur Dayne, was the finest knight of his age and died at the Tower of Joy.',
    sections: [
      { h: 'The sword of the morning', p: [
        'House Dayne of Starfall holds a castle on an island at the mouth of the Torentine in western Dorne, beneath the towering Palefall. They are of First Men blood, older than the Rhoynar, and legend says their ancestral sword **Dawn** was forged from the heart of a shooting star. Only a knight deemed worthy is named the Sword of the Morning; the greatest of them, Ser Arthur Dayne, held the title when he stood against [[eddard-stark|Eddard Stark]] and his companions at the Tower of Joy and died there.',
        'Arthur’s sister Ashara was a celebrated beauty at court and is rumoured in the North to have been Jon Snow’s mother, a tale the Reeds and the Daynes never confirm. Edric Dayne, young lord of Starfall, squired for Beric Dondarrion and the Brotherhood Without Banners and travelled with Arya Stark. Another kinsman, Ser Gerold of High Hermitage, called Darkstar, maimed Princess [[myrcella-baratheon|Myrcella]] during Arianne Martell’s failed plot and is now hunted by the Dornish. The family’s connection to the Tower of Joy makes it a quiet key to the deepest secret in the saga.',
      ]},
    ],
    related: ['eddard-stark', 'lyanna-stark', 'jon-snow', 'house-martell', 'house-targaryen'],
  },
  {
    slug: 'house-manderly', name: 'House Manderly', epithet: 'House Manderly of White Harbor', tier: 'minor',
    region: 'The North', seat: 'New Castle, White Harbor', words: 'Not recorded in the novels',
    sigil: 'A white merman holding a trident, on a blue-green field', founded: 'Exiled from the Reach long ago',
    titles: 'Lords of White Harbor, Wardens of the White Knife',
    crest: { field: '#1f6f8b', field2: '#154f63', charge: '#eef4f5', border: '#eef4f5', icon: 'trident' },
    summary: 'The richest and most powerful bannermen of the North, lords of White Harbor — the only true city north of the Neck. Lord Wyman’s genial bulk conceals a shrewd, grieving and deeply dangerous enemy of the Boltons and Freys.',
    sections: [
      { h: 'The North remembers', p: [
        'House Manderly came north long ago as exiles from the Reach, welcomed by the Starks and given the mouth of the White Knife to hold. They hold White Harbor, a bustling port of ships, trade and the only Faith of the Seven sept of any size in the North, and their knights and silver are vital to any claimant who would rule the North.',
        'Lord Wyman Manderly — known to some as **Lord Too-Fat-to-Sit-a-Horse** — lost his son Wendel at the Red Wedding, murdered by the [[house-frey|Freys]] under guest right. He bent the knee to the Lannisters and the Boltons only to win back his captive son Wylis and to lull his enemies, while secretly plotting with the North’s friends: he sent [[davos-seaworth|Davos Seaworth]] to find Rickon Stark on Skagos, and at Winterfell he served the Boltons’ envoy and three Freys the famous pie that the singer Abel sings of. Wyman is a true son of the North, and he has not forgotten.',
      ]},
    ],
    related: ['davos-seaworth', 'rickon-stark', 'house-bolton', 'house-frey', 'winterfell', 'house-stark'],
  },
  {
    slug: 'house-reed', name: 'House Reed', epithet: 'House Reed of Greywater Watch', tier: 'minor',
    region: 'The North (the Neck)', seat: 'Greywater Watch', words: 'Not recorded in the novels',
    sigil: 'A black lizard-lion on a grey-green field', founded: 'Age of Heroes (First Men)',
    titles: 'Lords of the Neck, crannogmen',
    crest: { field: '#8a9a70', field2: '#667750', charge: '#1c2417', border: '#1c2417', icon: 'frog' },
    summary: 'The crannogmen of the Neck: a small, secretive people who live on floating islands in the swamps and serve House Stark as loyal, if elusive, bannermen. Lord Howland Reed was Eddard Stark’s closest friend in the rebellion — and the only survivor of the Tower of Joy besides Ned himself.',
    sections: [
      { h: 'The crannogmen of the Neck', p: [
        'Greywater Watch is a castle that moves, built on a floating island hidden among the bogs and shifting waterways of the Neck, and no southron invader has ever found it. The crannogmen are a short, hardy people descended from the First Men before the Andals came, masters of frog spears, blowpipes and poisons, and the lords of the Neck have held the causeway against every enemy since the Kings of Winter first bent them to their will.',
        'Lord Howland Reed travelled to the Isle of Faces and met [[eddard-stark|Eddard]] during the [[roberts-rebellion|rebellion]], fought beside him at the Tower of Joy, and later sent his children Jojen and Meera to [[winterfell|Winterfell]] to guide [[bran-stark|Bran]] north. Jojen, called the Little Grandfather, is a greenseer who knows the day he will die; Meera is a skilled huntress who carries Bran through the snows beyond the Wall. Howland himself has not appeared in the story, but his knowledge of what happened at the Tower of Joy makes him one of the most important people in Westeros.',
      ]},
    ],
    related: ['bran-stark', 'eddard-stark', 'lyanna-stark', 'beyond-the-wall', 'magic', 'house-stark'],
  },
];
