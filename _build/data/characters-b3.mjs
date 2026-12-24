// Characters of A Song of Ice and Fire — Part IIc: Essos and the other powers.

export const charactersB3 = [
  // ───────────────────────────── ESSOS ─────────────────────────────
  {
    slug: 'jorah-mormont', name: 'Jorah Mormont', epithet: 'Ser Jorah, the exile of Bear Island', category: 'Essos', house: 'house-mormont',
    born: '254 AC', status: 'Alive — with the Second Sons outside Meereen', titles: 'Ser, Lord of Bear Island (former), Queensguard (former)', aliases: 'Jorah the Andal, The Exile',
    allegiance: '[[daenerys-targaryen|Daenerys Targaryen]], [[house-mormont|House Mormont]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Dance with Dragons',
    quote: { text: 'Rhaegar fought valiantly, Rhaegar fought nobly, Rhaegar fought honorably. And Rhaegar died.', src: 'Jorah Mormont, A Storm of Swords' },
    summary: 'A disgraced northern knight who fled to Essos, spied on Daenerys for the Iron Throne, fell in love with her, became her most faithful — and most troublesome — champion, and was banished for his betrayal.',
    sections: [
      { h: 'The exile', p: [
        'Jorah was the only son of [[jeor-mormont|Jeor Mormont]], Lord of Bear Island. He fought bravely during the Greyjoy Rebellion and was knighted, but he took a Hightower wife who disliked the bleak North and spent beyond his means; to pay his debts he sold poachers as slaves. Rather than face [[eddard-stark|Eddard Stark]]’s justice, he fled to Essos, leaving the North and his father behind in disgrace.',
        'In the Free Cities he became a sellsword and an informer for [[varys|Varys]], who promised him a royal pardon for spying on the exiled Targaryens. He joined [[daenerys-targaryen|Daenerys]] and [[viserys-targaryen|Viserys]] in Pentos as an adviser, and followed Dany into the Dothraki sea when she wed Khal Drogo. As she grew from a frightened girl into a queen, Jorah’s loyalty became genuine and his love hopeless and consuming.',
      ]},
      { h: 'The queen’s bear', p: [
        'Jorah saved Dany’s life many times, fought in her campaigns in Slaver’s Bay, and became her closest knight. He sent reports to Varys until Qarth, and when [[barristan-selmy|Barristan Selmy]] arrived and exposed him, Dany learned that Jorah had been spying on her since the beginning. She banished him from Meereen, and he went back to the dust and the fighting pits.',
        'He returned to Dany’s orbit in A Dance with Dragons, capturing [[tyrion-lannister|Tyrion Lannister]] to bring him to her, and both ended up sold into slavery and then freed into the Second Sons. Jorah has carried his guilt across half the world and still hopes to win back the queen’s favour. He is proof that a man’s sins can define him — or forge him anew.',
      ]},
    ],
    related: ['house-mormont', 'daenerys-targaryen', 'jeor-mormont', 'tyrion-lannister', 'varys', 'meereen'],
  },
  {
    slug: 'khal-drogo', name: 'Khal Drogo', epithet: 'The Great Khal of the Dothraki', category: 'Essos', house: null,
    born: '260 AC (approx.)', died: '298 AC in the Dothraki sea', titles: 'Khal of the Dothraki', aliases: 'The Great Khal, The Stallion Who Mounts the World',
    allegiance: 'The Dothraki', books: 'A Game of Thrones',
    summary: 'The mightiest Dothraki khal of his age, who wed Daenerys Targaryen for a price of ships and an army, came to love her, and whose funeral pyre awakened the dragons.',
    sections: [
      { h: 'The great khal', p: [
        'Drogo was a khal of the Dothraki: a towering warrior with a long black braid that had never been cut — for a Dothraki only cuts his braid if he is defeated — and a belt hung with the scalp-locks of his fallen foes. He had never lost a battle and led forty thousand riders. [[viserys-targaryen|Viserys Targaryen]] sold him his sister [[daenerys-targaryen|Daenerys]] for the promise of an army to win back the Iron Throne.',
        'Drogo took Dany as his khaleesi and, to her surprise, treated her gently and taught her to ride and to command. She learned the Dothraki language and customs, found her own courage, and came to love him; their son was foretold by the dosh khaleen as the **Stallion Who Mounts the World**. Viserys’s arrogance and threats cost him his life: Drogo crowned him with molten gold.',
      ]},
      { h: 'The pyre', p: [
        'Drogo was wounded in a duel over Dany’s honour and fell ill when the wound festered. The maegi Mirri Maz Duur, whom Dany had saved from the sack of the Lhazareen town, sacrificed Dany’s unborn son to quicken him, leaving Drogo alive but empty — a man who could not move or speak. Dany smothered him with a pillow.',
        'On Drogo’s funeral pyre Dany burned the maegi, three dragon eggs and the body of her sun-and-stars. When the fire died she emerged with three living dragons at her breast. Drogo’s death was the end of Dany’s childhood and the beginning of her reign: the khaleesi who walked into the fire came out a mother of dragons.',
      ]},
    ],
    related: ['daenerys-targaryen', 'viserys-targaryen', 'dragons', 'magic', 'house-targaryen'],
  },

  // ───────────────────────────── OTHER POWERS ─────────────────────────────
  {
    slug: 'petyr-baelish', name: 'Petyr Baelish', epithet: 'Littlefinger, Lord Protector of the Vale', category: 'Other', house: 'house-arryn',
    born: '268 AC (approx.)', status: 'Alive — Lord Protector of the Vale', titles: 'Master of Coin (former), Lord of Harrenhal, Lord Paramount of the Trident, Lord Protector of the Vale', aliases: 'Littlefinger, Petyr',
    allegiance: '[[house-arryn|House Arryn]] (as Protector), himself', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows',
    quote: { text: 'Life is not a song, sweetling. Someday you may learn that, to your sorrow.', src: 'Petyr Baelish' },
    summary: 'A minor lord from the Fingers who rose to be Master of Coin, Lord of Harrenhal and Lord Protector of the Vale by being cleverer than almost everyone, and by starting the war with a lie and a murder.',
    sections: [
      { h: 'The little lord', p: [
        'Petyr Baelish’s father was a minor lord of the Fingers, and Petyr was fostered at [[riverrun|Riverrun]] with the Tully children, where he fell hopelessly in love with [[catelyn-stark|Catelyn Tully]]. When he challenged Brandon Stark for her hand he was nearly killed; Catelyn’s sister Lysa, who adored him, nursed him back to health. Hoster Tully sent him away, and he built himself a new life in the capital as a customs officer, a moneylender and a brothel-keeper, known for his wit, his mockingbird sigil and his ability to make gold appear.',
        'As Master of Coin on Robert’s small council he doubled the crown’s debts to himself, bought the loyalty of low officials and courtiers, and listened to everything. He arranged for Lysa to poison [[jon-arryn|Jon Arryn]] and had Lysa write to Catelyn blaming the Lannisters; he then told Catelyn that the dagger used in the attempt on [[bran-stark|Bran]]’s life belonged to [[tyrion-lannister|Tyrion]]. He lied to [[eddard-stark|Ned Stark]] and betrayed him to Cersei when it mattered.',
      ]},
      { h: 'Chaos is a ladder', p: [
        'As the war he helped start tore the realm apart, Baelish profited at every turn. He negotiated the Tyrell-Lannister alliance, was made Lord of Harrenhal and Lord Paramount of the Trident, and arranged the murder of [[joffrey-baratheon|Joffrey]] with [[olenna-tyrell|Olenna Tyrell]], using Sansa Stark as his unwitting decoy. He spirited Sansa out of the city and into the Vale, pushed her aunt Lysa through the Moon Door when she threatened him, and became Lord Protector of the Vale.',
        'Under the name Alayne Stone, Sansa lives under his protection while he prepares to wed her to Harrold Hardyng and then reveal her claim to the North. Littlefinger is a man who has bought and sold the loyalties of half the court, and who plays on the ambitions of other people with cold joy. He is easily the most dangerous man in Westeros because no one sees him coming — except, perhaps, [[varys|Varys]].',
      ]},
    ],
    related: ['house-arryn', 'sansa-stark', 'the-eyrie', 'catelyn-stark', 'lysa-arryn', 'joffrey-baratheon'],
  },
  {
    slug: 'varys', name: 'Varys', epithet: 'The Spider, Master of Whisperers', category: 'Other', house: null,
    born: 'Unknown (Lys)', status: 'Alive — whereabouts unknown', titles: 'Master of Whisperers', aliases: 'The Spider, Rugen (as gaoler), The Eunuch',
    allegiance: '“For the realm”', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Dance with Dragons',
    summary: 'The bald, powdered eunuch who ran the intelligence network of the Iron Throne, knowing everyone’s secrets and using them to shape the fate of the Seven Kingdoms.',
    sections: [
      { h: 'The Spider', p: [
        'Varys was born a slave in Lys, as he himself tells it, and was gelded as a boy and left to die in a mummers’ troupe; he survived by his wits and became a master of disguise, a fence and a spy. He came to [[kings-landing|King’s Landing]] and served as Master of Whisperers to [[aerys-ii-targaryen|Aerys II]], then to [[robert-baratheon|Robert]], [[joffrey-baratheon|Joffrey]] and [[tommen-baratheon|Tommen]] — a survivor who always knew what to say.',
        'His “little birds” are orphan children who listen at doors and copy keys for him; his whisper network reaches every room in the Red Keep. During the Sack of King’s Landing he persuaded Aerys to open the gates to Tywin Lannister, and it was Varys who saved [[tyrion-lannister|Tyrion]] from the black cells after Tyrion was condemned to death. He visited Ned Stark in the cells in disguise, urging him to confess and take the black to save his life.',
      ]},
      { h: 'The mummer’s game', p: [
        'Varys claims to serve the realm, not any king. He is a rival of [[petyr-baelish|Littlefinger]] and secretly backed the cause of a young Targaryen claimant, Aegon, with the magister Illyrio Mopatis; when Tyrion was freed he smuggled him across the sea toward that end.',
        'In the epilogue of A Dance with Dragons, Varys had Grand Maester Pycelle and Ser Kevan Lannister murdered, coldly explaining to the dying Kevan that he was restoring the chaos needed for his chosen king to rise. His little birds finished the killing. He is the most patient and least visible power in the game, and his purposes remain hidden even from the reader.',
      ]},
    ],
    related: ['kings-landing', 'tyrion-lannister', 'petyr-baelish', 'house-lannister', 'magic', 'house-targaryen'],
  },
  {
    slug: 'sandor-clegane', name: 'Sandor Clegane', epithet: 'The Hound', category: 'Other', house: 'house-clegane',
    born: '270 AC (approx.)', status: 'Presumed dead — hinted to live as a gravedigger on the Quiet Isle', titles: 'Sworn shield to Joffrey Baratheon', aliases: 'The Hound, Dog',
    allegiance: '[[house-lannister|House Lannister]], [[joffrey-baratheon|Joffrey Baratheon]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows',
    summary: 'Joffrey’s brutal, scarred sworn shield, who despised knights and songs, terrified Sansa and protected her, fought for the Lannisters, and deserted — before finding something like peace as a novice on the Quiet Isle.',
    sections: [
      { h: 'The Hound', p: [
        'Sandor was the younger son of a landed knight, and his face was ruined as a boy when his brother [[gregor-clegane|Gregor]] pressed him into a brazier over a toy. The left side of his face is a mass of burn scars, and he hates fire, songs and knights, whose oaths he considers hollow lies. Fire is the one thing he truly fears.',
        'He served as [[joffrey-baratheon|Joffrey]]’s sworn shield and did the prince’s dirty work — hunting Mycah, the butcher’s boy, and dragging [[sansa-stark|Sansa]] before the queen. He mocked her for her songs but spared her worse cruelties from Joffrey and the Kingsguard, and he grew to care for her in his rough way.',
      ]},
      { h: 'The gravedigger', p: [
        'During the Battle of the Blackwater the wildfire in the river broke him; he fled the city in terror, abandoning the Lannisters. He made his way through the riverlands, was captured by the Brotherhood Without Banners, and ended up travelling with [[arya-stark|Arya Stark]], whom he meant to sell to her family. Arya hated him but learned from him; he was wounded in a fight at an inn and was left by her beside the river, close to death.',
        'A septon later reports that the Hound is dead and his bones lie in a grave, but on the Quiet Isle, [[brienne-of-tarth|Brienne]] meets a huge, scarred, limping gravedigger with a gift for horses. The Elder Brother insists that “the Hound is dead” and that Sandor Clegane has found peace as a lay brother. If it is him, the man who hated knights has found the closest thing to a true knight’s life by giving up the sword.',
      ]},
    ],
    related: ['house-clegane', 'arya-stark', 'sansa-stark', 'brienne-of-tarth', 'gregor-clegane', 'joffrey-baratheon'],
  },
  {
    slug: 'gregor-clegane', name: 'Gregor Clegane', epithet: 'The Mountain That Rides', category: 'Other', house: 'house-clegane',
    born: '265 AC (approx.)', died: '300 AC of his wounds; body taken by Qyburn', titles: 'Ser, sworn knight of House Lannister', aliases: 'The Mountain That Rides, The Mountain',
    allegiance: '[[house-lannister|House Lannister]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords',
    summary: 'A monstrous giant of a knight in Tywin Lannister’s service, guilty of rape, murder and the burning of the riverlands, who murdered Elia Martell and her children and was killed by the poisoned spear of Oberyn Martell.',
    sections: [
      { h: 'The Mountain', p: [
        'Gregor Clegane was the elder son of a landed knight and grew into the most feared warrior in Westeros: nearly eight feet tall, enormously strong, given to headaches and outbursts of pointless brutality. He killed his own father and sister as a boy, and was knighted by Prince [[rhaegar-targaryen|Rhaegar Targaryen]] on the battlefield. The violence never stopped.',
        'He was [[tywin-lannister|Tywin Lannister]]’s left hand in the riverlands during the [[war-of-the-five-kings|War of the Five Kings]], burning villages, raping, maiming and killing under the label of “foraging.” He had been one of the men who sacked King’s Landing in the last war, and he raped Elia Martell of Dorne and murdered her and her children for Lord Tywin.',
      ]},
      { h: 'The poisoned spear', p: [
        'When [[tyrion-lannister|Tyrion]] was tried for Joffrey’s murder, [[oberyn-martell|Oberyn Martell]] chose Gregor as the crown’s champion and fought him in trial by combat. Oberyn’s spear was coated with manticore venom; he wounded the Mountain repeatedly, demanding a confession, and then was caught and crushed. Gregor died in agony over the following days as the poison worked through him.',
        'His body was claimed by the disgraced maester Qyburn, who had been experimenting on living and dead flesh. When [[cersei-lannister|Cersei]] needed a champion for her own trial, the giant silent knight Ser Robert Strong appeared in the Kingsguard, cloaked and helmeted, never eating, speaking or removing his armour. Strong is believed by almost everyone to be Gregor Clegane reanimated; the Mountain may yet fight again.',
      ]},
    ],
    related: ['house-clegane', 'oberyn-martell', 'sandor-clegane', 'tywin-lannister', 'house-lannister', 'kings-landing'],
  },
  {
    slug: 'brienne-of-tarth', name: 'Brienne of Tarth', epithet: 'The Maid of Tarth, the Beauty', category: 'Other', house: null,
    born: '287 AC (approx.)', status: 'Alive — in service to Lady Stoneheart', titles: 'Sworn sword, member of the Rainbow Guard (former)', aliases: 'Brienne the Beauty, The Maid of Tarth',
    allegiance: '[[house-stark|House Stark]] (sworn to Sansa and Catelyn), [[renly-baratheon|Renly Baratheon]] (former)', books: 'A Clash of Kings, A Storm of Swords, A Feast for Crows, A Dance with Dragons (POV in A Feast for Crows)',
    quote: { text: 'No chance, and no choice.', src: 'Brienne of Tarth, A Feast for Crows' },
    summary: 'The huge, ungainly, utterly honourable daughter of Lord Selwyn Tarth, who became a knight in all but name, joined Renly’s Rainbow Guard, escorted Jaime Lannister across the war-torn riverlands, and is sworn to find Sansa Stark.',
    sections: [
      { h: 'The beauty of Tarth', p: [
        'Brienne is the only surviving child of Lord Selwyn of Tarth, and her father’s heir. She is huge for a woman, strong as a man, with crooked teeth, a broken nose and muddy brown hair; cruel boys called her **Brienne the Beauty** in mockery. She loved fighting from childhood and trained with the sword until she could beat almost any man in the Evenfall Hall yard. She went to [[renly-baratheon|Renly]]’s camp, won a place in his Rainbow Guard, and was treated by him with a kindness she never forgot.',
        'When Renly was killed by the shadow, Brienne was in his tent with [[catelyn-stark|Catelyn Stark]] and was blamed by the Tyrells. Catelyn saved her and took her into her service. Brienne swore to protect the Stark daughters and to bring Catelyn’s daughters home.',
      ]},
      { h: 'Oathkeeper', p: [
        'Brienne guarded [[jaime-lannister|Jaime]] as a captive from Riverrun to King’s Landing, and he repaid her courage by saving her from a bear pit at Harrenhal. He gave her the Valyrian steel sword forged from Ned Stark’s Ice, which she named **Oathkeeper**, and sent her to find Sansa Stark and keep her safe. Brienne’s quest through a broken riverlands — with her squire Podrick Payne, and encounters with the Brotherhood and the Elder Brother of the Quiet Isle — is a journey of a true knight in a world that has none.',
        'She found Sansa at last in the Vale, but Sansa was hidden and did not take her service; Brienne then walked into a trap set by [[petyr-baelish|Littlefinger]]’s men and was captured by the Brotherhood. Lady Stoneheart offered her a choice: bring her [[jaime-lannister|Jaime Lannister]], or hang. At the end of A Dance with Dragons, Brienne appears before Jaime and tells him he must come with her alone. Her honour is being tested to the breaking point.',
      ]},
    ],
    related: ['jaime-lannister', 'catelyn-stark', 'sansa-stark', 'renly-baratheon', 'house-stark', 'orders-and-societies'],
  },
  {
    slug: 'walder-frey', name: 'Walder Frey', epithet: 'The Late Lord Frey, Lord of the Crossing', category: 'Other', house: 'house-frey',
    born: '208 AC (approx.)', status: 'Alive — Lord of the Twins', titles: 'Lord of the Crossing', aliases: 'The Late Lord Frey, Old Walder',
    allegiance: '[[house-frey|House Frey]]', books: 'A Game of Thrones, A Storm of Swords, A Feast for Crows',
    summary: 'The ancient, spiteful and supremely prolific Lord of the Twins, who broke guest right at the Red Wedding and murdered the king he had sworn to serve.',
    sections: [
      { h: 'The Late Lord', p: [
        'Walder Frey is over ninety, married many times over, and father to a swarm of children, grandchildren and great-grandchildren whose names he barely remembers. He styles himself Lord of the Crossing and has grown rich charging tolls for the only bridge across the Green Fork for a hundred leagues. He came late to [[roberts-rebellion|Robert’s Rebellion]] and waited until the war was decided before declaring for the throne, earning the name **the Late Lord Frey**.',
        'He lent [[robb-stark|Robb Stark]] his bridge in exchange for a royal marriage for one of his daughters. When Robb broke that promise for love, Walder kept his anger quiet and listened to the Lannisters. He plotted the Red Wedding with [[roose-bolton|Roose Bolton]] and [[tywin-lannister|Tywin Lannister]].',
      ]},
      { h: 'The Red Wedding', p: [
        'At the wedding of his daughter Roslin to [[edmure-tully|Edmure Tully]], Walder’s musicians played *The Rains of Castamere* and his men slaughtered the northern host under the guest right he had invoked. Robb Stark, [[catelyn-stark|Catelyn Stark]] and thousands of their men died that night. Walder has since boasted of the deed, married his daughters and granddaughters into the riverlands, and taken [[riverrun|Riverrun]] through his son Emmon.',
        'But the Freys are the most hated house in Westeros. Lady Stoneheart hangs them from the riverbanks; the Manderlys of White Harbor served three Freys in a pie; and every child in the riverlands knows the song of the Rat Cook, who served his king’s son in a pie and was condemned by the gods to eat his own young forever. Old Walder rattles on, surrounded by his divided heirs and a kingdom of enemies.',
      ]},
    ],
    related: ['house-frey', 'robb-stark', 'catelyn-stark', 'house-tully', 'house-bolton', 'house-manderly'],
  },
  {
    slug: 'roose-bolton', name: 'Roose Bolton', epithet: 'The Leech Lord, Lord of the Dreadfort', category: 'Other', house: 'house-bolton',
    born: '255 AC (approx.)', status: 'Alive — at Winterfell', titles: 'Lord of the Dreadfort, Warden of the North, Lord of Winterfell', aliases: 'The Leech Lord',
    allegiance: '[[house-bolton|House Bolton]]', books: 'A Game of Thrones, A Clash of Kings, A Storm of Swords, A Dance with Dragons',
    summary: 'The pale, soft-spoken Lord of the Dreadfort who served Robb Stark as a bannerman while plotting his murder, and now rules the North from Winterfell under the Iron Throne’s blessing.',
    sections: [
      { h: 'Our blades are sharp', p: [
        'Roose is the head of House Bolton, an old and feared northern line, and the latest in a long history of Boltons who rebelled against the Starks. He is a lean, quiet man with pale eyes, an oddly soft voice and a habit of applying leeches to his body to “purify” his blood. His cruelty is cold and administrative: he does not shout, and he rarely forgives.',
        'He joined [[robb-stark|Robb Stark]]’s host in the [[war-of-the-five-kings|War of the Five Kings]] and was one of the king’s most trusted commanders, but he began to hedge as Robb’s star fell. He covertly exchanged messages with [[tywin-lannister|Tywin Lannister]], kept his own host fresh while others bled at the Fords, and agreed to betray his king in exchange for the Wardenship of the North.',
      ]},
      { h: 'The Warden of the North', p: [
        'At the Red Wedding, Roose drove his dagger into Robb Stark’s heart, spoke the words *Jaime Lannister sends his regards*, and then watched the northern army butchered in the feast hall. He was rewarded with the Wardenship, the fake Arya Stark as a bride for his bastard [[ramsay-bolton|Ramsay]], and the task of holding the North while the Lannisters held the south. He married Walda Frey, a plump young girl, and has been given word that she carries his trueborn child.',
        'Now Roose sits in [[winterfell|Winterfell]], surrounded by enemies who bow but do not love him: the Manderlys, the mountain clans, the vicious Ramsay and, at the last, the army of [[stannis-baratheon|Stannis Baratheon]]. He is sworn to the Iron Throne and his new Frey kin, but if the North rises again, Roose Bolton is the man it will rise against first.',
      ]},
    ],
    related: ['house-bolton', 'ramsay-bolton', 'winterfell', 'robb-stark', 'walder-frey', 'stannis-baratheon'],
  },
  {
    slug: 'ramsay-bolton', name: 'Ramsay Bolton', epithet: 'Ramsay Snow, the Bastard of the Dreadfort', category: 'Other', house: 'house-bolton',
    born: '280 AC (approx.)', status: 'Alive — at Winterfell', titles: 'Lord of the Hornwood, Lord of Winterfell, Ramsay Bolton (legitimised)', aliases: 'Ramsay Snow, The Bastard of the Dreadfort, Reek (his old alias)',
    allegiance: '[[house-bolton|House Bolton]]', books: 'A Clash of Kings, A Storm of Swords, A Dance with Dragons',
    summary: 'Roose Bolton’s sadistic bastard son, a torturer and hunter who broke Theon Greyjoy into Reek, married the false Arya Stark, and holds Winterfell with terror while Stannis closes in.',
    sections: [
      { h: 'The bastard of the Dreadfort', p: [
        'Ramsay was born to a miller’s wife whom Roose Bolton raped; the boy became a cruel, ugly and unpredictable man, and Roose eventually legitimised him as his heir after the deaths of his trueborn sons. Before that, Ramsay had been the creature the people of the winter town called **the Bastard**, and he had learned that fear and cruelty could make him feel like a lord. He was given the Hornwood lands after he forced Lady Hornwood to marry him and then starved her to death.',
        'He mocked Theon Greyjoy and then captured him, flayed and mutilated him, named him **Reek**, and kept him as a pet. Ramsay’s pleasures are hunting women through the woods with dogs and flaying the skin from his prisoners. He is feared by his own men and mostly despised by his father, who considers him a useful but unstable weapon.',
      ]},
      { h: 'Lord of Winterfell', p: [
        'After the Red Wedding Roose presented Ramsay with a prize: Jeyne Poole, [[sansa-stark|Sansa Stark]]’s friend, dressed up as Arya Stark. Ramsay married her at Winterfell and abused her, but the girl escaped with Theon after the wildlings sent by Jon Snow attacked the castle. Ramsay’s response was the **pink letter** to [[jon-snow|Jon Snow]], claiming that Stannis Baratheon was dead, that Mance Rayder was captured, and that “Arya” and Reek had fled.',
        'Now Ramsay and Roose wait behind the walls of Winterfell as Stannis’s snowbound host approaches. Ramsay wants to ride out and destroy the enemy, and Roose wants to let the snow finish them instead. Whichever Bolton you fear more, Ramsay is the one who enjoys the hunt.',
      ]},
    ],
    related: ['house-bolton', 'roose-bolton', 'theon-greyjoy', 'winterfell', 'jon-snow', 'stannis-baratheon'],
  },
];
