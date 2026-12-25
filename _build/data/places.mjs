// Places of A Song of Ice and Fire — castles, cities and regions.

export const places = [
  {
    slug: 'winterfell', name: 'Winterfell', epithet: 'The ancient seat of House Stark, heart of the North', type: 'Castle', region: 'The North',
    ruler: 'House Bolton (occupied); House Stark (historic)', allegiance: '[[house-stark|House Stark]], [[house-bolton|House Bolton]] (currently)', founded: 'Age of Heroes, by Bran the Builder',
    map: 'the-north', mapCaption: 'Original schematic map of the North',
    summary: 'The thousand-year-old castle at the heart of the North: seat of House Stark, the warmest place in a cold land, and the prize every northern claimant must hold.',
    sections: [
      { h: 'The castle of the Kings of Winter', p: [
        'Winterfell was raised in the Age of Heroes by [[house-stark|Bran the Builder]], the legendary First Man who is also credited with [[the-wall|the Wall]] and the Hightower. It is not a single castle but a sprawling complex of keeps and halls built over hot springs whose waters run through its walls, keeping the place habitable through the harshest northern winters. Grey granite walls and ancient towers enclose a godswood with a great weirwood heart tree, a glass garden, a winter town for the smallfolk, and the crypts where the Kings and Lords of Winterfell are buried with their iron swords.',
        'For thousands of years Winterfell was the seat of the Kings of Winter, then the Lords of Winterfell and Wardens of the North under the Iron Throne. The crypts, the First Keep and the ruined Broken Tower hold as many secrets as any castle in Westeros; the Stark children grew up climbing its walls and listening to Old Nan’s tales in the Great Keep.',
      ]},
      { h: 'Sacked and rebuilt', p: [
        'When [[robb-stark|Robb Stark]] marched south in the [[war-of-the-five-kings|War of the Five Kings]], Winterfell was left lightly defended. [[theon-greyjoy|Theon Greyjoy]] took it with a handful of men, and when the Stark boys vanished he had two miller’s sons killed and hung from the walls in their place. [[ramsay-bolton|Ramsay Bolton]]’s men then sacked and burned the castle, as [[roose-bolton|Roose Bolton]] later admitted, and most of its towers were left in ruins.',
        'The Boltons rebuilt enough of Winterfell to make it their seat. Roose installed himself there as Warden of the North, and Ramsay married the false Arya Stark — Jeyne Poole — beneath its walls. Theon and Jeyne escaped over the battlements, and [[stannis-baratheon|Stannis Baratheon]] is buried in snow before the castle, while the northern houses wait to see who will hold the ancient seat of the Starks when winter ends.',
      ]},
    ],
    related: ['house-stark', 'house-bolton', 'the-wall', 'beyond-the-wall', 'robb-stark', 'ramsay-bolton'],
  },
  {
    slug: 'the-wall', name: 'The Wall', epithet: 'The shield that guards the realms of men', type: 'Fortification', region: 'The North',
    ruler: 'The Night’s Watch', allegiance: '[[nights-watch|The Night’s Watch]]', founded: 'Age of Heroes, after the Long Night',
    map: 'the-north', mapCaption: 'Original schematic map of the North',
    summary: 'A colossal barrier of ice stretching three hundred miles across the northern edge of the Seven Kingdoms: seven hundred feet high, raised by Bran the Builder and held by the Night’s Watch against the dark beyond.',
    sections: [
      { h: 'Ice and stone and old magic', p: [
        'The Wall runs from the Bay of Seals in the east to the Bay of Ice in the west, a wall of ice three hundred miles long and seven hundred feet high, wide enough at its base for a dozen riders to pass abreast. Legend says [[house-stark|Bran the Builder]] raised it after the Long Night, perhaps with the help of giants and the children of the forest, and that ancient magic is woven into its ice — magic the [[religions|old gods]] and the free folk still fear.',
        'Nineteen castles were built along its length to house the [[nights-watch|Night’s Watch]]; by the time of the first book only three remain garrisoned: Castle Black in the shadow of the Wall, with the Nightfort and other ruined castles nearby; Eastwatch-by-the-Sea, the Watch’s port; and the Shadow Tower in the west. The Wall is defended with fire, arrows, boiling oil and the courage of a dwindling brotherhood, and its gates are few and guarded.',
      ]},
      { h: 'The war at the Wall', p: [
        'In the first book [[jon-snow|Jon Snow]] took the black and came to Castle Black, just as [[benjen-stark|Benjen Stark]] vanished beyond the Wall. The wildlings, united under [[mance-rayder|Mance Rayder]], marched on the Wall to escape the Others, and the Watch’s numbers were decimated at the Fist of the First Men and the mutiny at Craster’s Keep. Only a heroic defence at Castle Black — and the last-minute cavalry of [[stannis-baratheon|Stannis Baratheon]] — turned back Mance’s host.',
        'Afterwards the Wall became a place of strange alliances. Jon was elected 998th Lord Commander, let thousands of wildlings through the gates, and signed a loan from the Iron Bank to feed them. [[melisandre|Melisandre]] burned a glamoured “Mance” at Castle Black, and Stannis kept his court there before marching on [[winterfell|Winterfell]]; Selyse, Shireen and the red queen remained behind. The Wall still stands, but the things beyond it are no longer a story.',
      ]},
    ],
    related: ['nights-watch', 'beyond-the-wall', 'winterfell', 'jon-snow', 'stannis-baratheon'],
  },
  {
    slug: 'beyond-the-wall', name: 'Beyond the Wall', epithet: 'The Haunted Forest, the Frostfangs and the lands of the free folk', type: 'Wilderness', region: 'The far North',
    ruler: 'The free folk (various clans)', allegiance: 'Free folk; the Others', founded: 'Ancient',
    map: 'beyond-the-wall', mapCaption: 'Original schematic map of the lands beyond the Wall',
    summary: 'The vast, frozen country north of the Wall: home to the free folk, the giants and the children of the forest, and now the hunting ground of the Others and their wights.',
    sections: [
      { h: 'The lands of the free folk', p: [
        'Beyond the Wall lies a wilderness of haunted forest, frozen rivers, mountains and ice: the Haunted Forest wrapping the eastern approach, the towering Frostfangs with the Skirling Pass through them, the grim valley of the Thenns far to the north, and the frozen shore where the ice-river clans dwell. The free folk — wildlings to the southrons — live in small clans with their own laws, led by men and women who fight for the place, and follow no king but the one they choose.',
        'Among the landmarks of the far north are the Fist of the First Men, an ancient ringfort, and Craster’s Keep, the hall of a terrible man who gives his sons to the cold. Farther east lie the icy forests and the ruins of Hardhome, where thousands of wildlings died when the sea swallowed the settlement. Here too roam the giants, the last of the children of the forest, direwolves, mammoths and worse.',
      ]},
      { h: 'The Others and the dead', p: [
        'The true danger beyond the Wall is the Others, the White Walkers: cold, elegant, inhuman beings who appeared first in the opening pages of A Game of Thrones, killing the ranger Waymar Royce and his men. They command wights, the reanimated dead whose blue eyes kindle when they rise, and the cold and the fog go before them. Only dragonglass, and perhaps Valyrian steel, seems able to harm them.',
        'The Night’s Watch’s great ranging found the Fist of the First Men destroyed and the rangers scattered; the survivors fell back to the Wall, some in terror, some in despair. [[bran-stark|Bran Stark]] is hidden in a cave guarded by the children of the forest and a greenseer, and the free folk have fled south through the Wall. Beyond the Wall, the Long Night’s old enemy has returned.',
      ]},
    ],
    related: ['the-wall', 'nights-watch', 'winterfell', 'jon-snow', 'bran-stark', 'mance-rayder'],
  },
  {
    slug: 'kings-landing', name: 'King’s Landing', epithet: 'The capital of the Seven Kingdoms', type: 'City', region: 'The Crownlands',
    ruler: 'King Tommen Baratheon and Queen Regent Cersei Lannister', allegiance: 'The Iron Throne', founded: 'By Aegon the Conqueror, at the site of his landing',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'The crowded, stinking, magnificent capital of the Seven Kingdoms: seat of the Iron Throne, the Red Keep, the Great Sept of Baelor and a million schemes.',
    sections: [
      { h: 'The city on the Blackwater', p: [
        'King’s Landing was built where [[aegons-conquest|Aegon the Conqueror]] first landed on the mainland, on the northern shore of the Blackwater Rush at its mouth on the Narrow Sea. A walled port of half a million souls, it is ruled from the Red Keep — the castle raised by Maegor the Cruel, with the Iron Throne of a thousand swords in its Great Hall — and centred on the Great Sept of Baelor, the Dragonpit and the slums of Flea Bottom. The city is a sinking, brawling, filthy place whose smells are an old joke and whose people are a constant danger to their rulers.',
        'Aegon’s descendants made it the capital of the Targaryen kings and, after the rebellion, of the Baratheon dynasty. [[tywin-lannister|Tywin Lannister]] sacked the city at the end of [[roberts-rebellion|Robert’s Rebellion]], ransacking it under a false peace while [[jaime-lannister|Jaime Lannister]] killed the Mad King in the throne room. The grandeur of the Red Keep and the stench of the streets have been the city’s twin faces ever since.',
      ]},
      { h: 'The capital at war', p: [
        'In A Game of Thrones it was the stage for [[eddard-stark|Eddard Stark]]’s investigation and death and for the plots of [[cersei-lannister|Cersei]] and [[petyr-baelish|Petyr Baelish]]. The city then survived the [[war-of-the-five-kings|War of the Five Kings]]: the Battle of the Blackwater was fought in the river outside its walls, the mob rioted at the sight of the Queen, and [[tyrion-lannister|Tyrion Lannister]] saved it with wildfire and a chain before being condemned for the king’s murder.',
        'In the later books the capital is a nest of vipers. Cersei’s misrule and her deal with the Faith Militant brought her own arrest and naked walk of penance; the Tyrells and the Lannisters jostle behind the boy-king Tommen; the High Septon holds Queen Margaery in the Great Sept; and Qyburn’s silent knight Ser Robert Strong waits in the Kingsguard. Winter has not yet reached the capital, but the city has never been closer to tearing itself apart.',
      ]},
    ],
    related: ['house-baratheon', 'house-lannister', 'house-tyrell', 'cersei-lannister', 'tywin-lannister', 'winterfell'],
  },
  {
    slug: 'casterly-rock', name: 'Casterly Rock', epithet: 'The seat of House Lannister', type: 'Castle', region: 'The Westerlands',
    ruler: 'House Lannister', allegiance: '[[house-lannister|House Lannister]]', founded: 'Age of Heroes, by Lann the Clever (legend)',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'The great fortress of the Westerlands, carved into a mountain above the sea and built over gold mines that have made House Lannister the richest family in Westeros.',
    sections: [
      { h: 'The Rock and the gold', p: [
        'Casterly Rock is a colossal fortress raised on and in a great stone hill beside the Sunset Sea, above the port city of Lannisport. Its halls are carved into the living rock, its stairways and tunnels twist for miles, and its lower caverns are mines: the gold of the Rock made the Lannisters the wealthiest house in the Seven Kingdoms and paid for half the wars of the realm. Legend says the trickster Lann the Clever won the castle from the Casterlys by wit rather than arms, and his descendants ruled as the Kings of the Rock until Loren Lannister knelt before [[aegons-conquest|Aegon the Conqueror]].',
        'Under [[tywin-lannister|Tywin Lannister]] the Rock became the seat of a family that was feared as much as envied. Tywin crushed the Reynes and Tarbecks, served as Hand of the King to [[aerys-ii-targaryen|Aerys II]], and returned home after Aerys’s jealousy drove him from court. His wife Joanna died at the Rock giving birth to [[tyrion-lannister|Tyrion]], and the shadow of her loss never left the family.',
      ]},
      { h: 'The lions and their legacy', p: [
        'During the [[war-of-the-five-kings|War of the Five Kings]], the Rock served as the Lannister base in the west. Tywin was away in the riverlands and the capital, and the castle was held by his household; after Tywin’s murder the lordship passed through Cersei and Tyrion’s claims, and the captive [[edmure-tully|Edmure Tully]] was sent there as a hostage. The Lannister children grew up amidst its gold and its coldness.',
        'The Rock remains the great stronghold of the west, but its wealth has been spent, its old lion is dead at his son’s hand, and its heirs are a haunted queen in King’s Landing, an absent kingslayer and a dwarf in exile across the sea. The Rock is still rich and still proud — and the family that owns it has never been more divided.',
      ]},
    ],
    related: ['house-lannister', 'tywin-lannister', 'tyrion-lannister', 'cersei-lannister', 'jaime-lannister', 'kings-landing'],
  },
  {
    slug: 'riverrun', name: 'Riverrun', epithet: 'The seat of House Tully', type: 'Castle', region: 'The Riverlands',
    ruler: 'Emmon Frey (installed by the Iron Throne); House Tully (historic)', allegiance: '[[house-tully|House Tully]], [[house-frey|House Frey]] (currently)', founded: 'Age of Heroes',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'A red sandstone castle set where the Tumblestone flows into the Red Fork, able to flood its own walls to become an island — and the heart of the riverlands that every war tramples.',
    sections: [
      { h: 'The castle on the fork', p: [
        'Riverrun is a triangular castle of red sandstone built at the point where the Tumblestone joins the Red Fork of the Trident. Its western walls can be flooded by opening a sluice gate, turning the castle into an island ringed by a deep moat, and the riverlands around it are green, fertile and almost impossible to defend. House Tully rose to greatness when Edmyn Tully forsook Harren the Black for [[aegons-conquest|Aegon the Conqueror]]; for his reward he was made Lord Paramount of the Trident.',
        'Riverrun is associated with the Tully words — *Family, Duty, Honor* — and with the leaping trout of their sigil. Hoster Tully ruled there through the [[war-of-the-five-kings|War of the Five Kings]] until his death, and his son [[edmure-tully|Edmure]] held it with his uncle the Blackfish at his side.',
      ]},
      { h: 'Sieges and weddings', p: [
        'When the war began, [[jaime-lannister|Jaime Lannister]] besieged Riverrun, and [[robb-stark|Robb Stark]] lifted the siege and took the Kingslayer captive in the Whispering Wood. Hoster died soon after; Edmure then rode to the Twins for his wedding to Roslin Frey and was captured in the Red Wedding, while the Blackfish held Riverrun in his name.',
        'The Lannisters and Freys besieged Riverrun again, and Jaime Lannister took command of the siege. He sent Edmure into the castle to yield it; Edmure opened the gates, the Blackfish escaped, and Riverrun was handed to Emmon Frey, a son of old Walder. The riverlords resented the upstart Freys and the absent [[petyr-baelish|Littlefinger]], the Lannisters’ Lord Paramount of the Trident, and the Brotherhood still fights on in the name of House Tully.',
      ]},
    ],
    related: ['house-tully', 'edmure-tully', 'brynden-tully', 'catelyn-stark', 'house-frey', 'jaime-lannister'],
  },
  {
    slug: 'the-eyrie', name: 'The Eyrie', epithet: 'The seat of House Arryn, the mountain castle of the Vale', type: 'Castle', region: 'The Vale of Arryn',
    ruler: 'Robert Arryn, with Petyr Baelish as Lord Protector', allegiance: '[[house-arryn|House Arryn]]', founded: 'Age of Heroes (as a seat of the Mountain Kings)',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'A small, elegant castle perched high on the Giant’s Lance, reached only by a treacherous mountain path and three waycastles: considered impregnable, and cold enough to be abandoned in winter.',
    sections: [
      { h: 'The castle in the sky', p: [
        'The Eyrie is the ancestral seat of [[house-arryn|House Arryn]]: seven slender white towers high on the shoulder of the Giant’s Lance, the great mountain of the Vale. It can be reached only by a narrow, winding path guarded by the three waycastles of Stone, Snow and Sky, and then by mule along the last ridge. The castle is small and its defences rest less on walls than on altitude.',
        'Within are the High Hall, the Moon Door — a narrow door in the floor of the hall opening onto a six-hundred-foot drop — and the sky cells, cells with open walls that slope toward the void. Below, at the foot of the mountain, is the Gates of the Moon, the castle where the Arryns winter, since the Eyrie is abandoned when the snows come.',
      ]},
      { h: 'The Vale in the war', p: [
        '[[lysa-arryn|Lysa Arryn]] kept the Vale out of the [[war-of-the-five-kings|War of the Five Kings]], holding her son and the knights of the Vale at the Eyrie and letting [[tyrion-lannister|Tyrion]] go after a farce of a trial in the High Hall. When Lysa was pushed through the Moon Door by [[petyr-baelish|Petyr Baelish]], he became Lord Protector of her sickly son [[robert-arryn|Robert Arryn]].',
        'Petyr brought [[sansa-stark|Sansa Stark]] to the Vale as his bastard daughter Alayne Stone, and the Eyrie became her schoolroom in the game of thrones. The lords of the Vale — Yohn Royce and the rest — grumble at the upstart Protector, and some wonder at the peculiar education and the distant cousin Harrold Hardyng that Petyr keeps in reserve. As winter closes the passes, the Vale remains untouched by war, and waiting.',
      ]},
    ],
    related: ['house-arryn', 'jon-arryn', 'lysa-arryn', 'robert-arryn', 'petyr-baelish', 'sansa-stark'],
  },
  {
    slug: 'highgarden', name: 'Highgarden', epithet: 'The seat of House Tyrell, rose of the Reach', type: 'Castle', region: 'The Reach',
    ruler: 'House Tyrell', allegiance: '[[house-tyrell|House Tyrell]]', founded: 'Age of Heroes (as a seat of the Gardener Kings)',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'The graceful castle of House Tyrell on the River Mander, set among gardens and roses: the most beautiful seat in the Seven Kingdoms and the heart of its richest region.',
    sections: [
      { h: 'The rose of the Reach', p: [
        'Highgarden is the seat of the Lords Paramount of the Mander, raised on a hill above the River Mander amid gardens, briars and roses. It was the seat of the Gardener Kings of the Reach until King Mern IX burned at the Field of Fire; his steward Harlen Tyrell yielded the castle to [[aegons-conquest|Aegon the Conqueror]] and was rewarded with the lordship, making the Tyrells one of the great houses of Westeros.',
        'The Reach is the richest and most populated region of the Seven Kingdoms, the breadbasket that feeds much of the realm, and Highgarden is its heart. The Tyrells boast a long history of chivalry and courtesies, though their bannermen — the Hightowers of Oldtown, the Tarlys of Horn Hill and others — have blood just as old. It is a castle of music, flowers and schemes, ruled in fact by [[olenna-tyrell|Olenna Tyrell]] and in name by her son [[mace-tyrell|Mace]].',
      ]},
      { h: 'The roses at war', p: [
        'During the [[war-of-the-five-kings|War of the Five Kings]], Highgarden threw its strength behind [[renly-baratheon|Renly Baratheon]], then switched to the Lannisters after Renly’s death. [[margaery-tyrell|Margaery Tyrell]] married Joffrey and then Tommen, and the Reach’s armies won the Battle of the Blackwater and became the greatest counterweight to Lannister power in the capital.',
        'But the roses have their thorns. Olenna had a hand in Joffrey’s death, Cersei’s jealousy has put Margaery on trial, and [[euron-greyjoy|Euron Greyjoy]]’s ironborn have seized the Shield Islands at the mouth of the Mander and are raiding up the river toward Highgarden itself. In A Feast for Crows the castle is held by Mace’s heir Willas and his brother Garlan while the family fights on several fronts — and winter is coming to the garden.',
      ]},
    ],
    related: ['house-tyrell', 'mace-tyrell', 'olenna-tyrell', 'margaery-tyrell', 'loras-tyrell', 'oldtown'],
  },
  {
    slug: 'sunspear', name: 'Sunspear', epithet: 'The seat of House Martell, capital of Dorne', type: 'City', region: 'Dorne',
    ruler: 'Prince Doran Martell', allegiance: '[[house-martell|House Martell]]', founded: 'Age of Heroes (Old Palace); Nymeria’s coming',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'The sun-baked capital of Dorne, where the Old Palace and the Sandship guard the shadow city: seat of the Martells and of a vengeance that has waited seventeen years.',
    sections: [
      { h: 'The Old Palace and the shadow city', p: [
        'Sunspear is the seat of the Princes of Dorne, a sprawling palace-and-fortress of sandstone rising from the hot plain near the sea: the Old Palace of the Martells, the Spear Tower and the Sandship. Around it spreads the shadow city, a maze of adobe houses, bazaars and dusty alleys. South of the palace lie the Water Gardens, the princes’ pleasure gardens where Dornish children of every birth are said to play together.',
        'Dorne is unlike the rest of the Seven Kingdoms: hot, dry, Rhoynar in blood and law, where women inherit equally with men and where the old feuds burn for generations. The Martells are of Nymeria’s blood — the warrior queen who burned her ten thousand ships and wed Mors Martell — and their words, *Unbowed, Unbent, Unbroken*, are a history in three lines.',
      ]},
      { h: 'The prince and the princess', p: [
        '[[doran-martell|Doran Martell]] ruled Dorne from Sunspear and the Water Gardens, keeping his province out of the [[war-of-the-five-kings|War of the Five Kings]] while nursing a secret plan for vengeance. His daughter [[arianne-martell|Arianne]] and her cousins the Sand Snakes wanted fire and blood at once; when Arianne crowned [[myrcella-baratheon|Myrcella Baratheon]], the plot ended in disaster and Darkstar’s attack on the girl.',
        'After Arianne’s arrest Doran revealed the length of his patience: a Targaryen restoration, with his son Quentyn sent to Meereen and his daughter now his trusted heir. Myrcella remains in Dorne, maimed but alive, betrothed to Trystane; the Sand Snakes have been sent on missions of their own; and Sunspear is watching a Targaryen claimant land in the Stormlands, waiting to see whether the sun will rise over a dragon.',
      ]},
    ],
    related: ['house-martell', 'doran-martell', 'oberyn-martell', 'arianne-martell', 'quentyn-martell', 'meereen'],
  },
  {
    slug: 'dragonstone', name: 'Dragonstone', epithet: 'The ancient seat of House Targaryen', type: 'Castle', region: 'The Narrow Sea',
    ruler: 'Stannis Baratheon (historic); held for the Iron Throne after its fall', allegiance: '[[house-targaryen|House Targaryen]] (historic), [[house-baratheon|House Baratheon]]', founded: 'Valyrian, before the Doom',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'A volcanic island fortress at the mouth of the Blackwater, carved with dragons and gargoyles and sea monsters: the last Valyrian seat in Westeros and the place where Daenerys was born.',
    sections: [
      { h: 'The island of dragons', p: [
        'Dragonstone is an island in the Narrow Sea at the mouth of the Blackwater Rush, a smoking volcanic mountain crowned by a fortress carved into its dark stone. The Targaryens built it as their westernmost outpost of the Valyrian Freehold, decorating its walls with dragons, gargoyles and monstrous beasts. Twelve years before the [[doom-of-valyria|Doom of Valyria]], Aenar Targaryen fled to Dragonstone with his family and dragons, and the island became the last refuge of the dragonlords.',
        'A century later [[aegons-conquest|Aegon the Conqueror]] sailed from Dragonstone to conquer the Seven Kingdoms, and the island remained the traditional seat of the heir to the Iron Throne. It is a place of wind, salt, mines and old enchantment, with the Stone Drum and the Sea Dragon Tower and a beach of black sand.',
      ]},
      { h: 'The stormborn and the red woman', p: [
        'During [[roberts-rebellion|Robert’s Rebellion]], Queen Rhaella died on Dragonstone giving birth to [[daenerys-targaryen|Daenerys]] during a great storm, and the infant and her brother [[viserys-targaryen|Viserys]] escaped the island just ahead of the rebel fleet. Robert later gave Dragonstone to his brother [[stannis-baratheon|Stannis]], who held it through the reign and after, turning it into the seat of the red god R’hllor and [[melisandre|Melisandre]]’s fires.',
        'On Dragonstone Melisandre crowned Stannis with light and shadow, and a shadow born in its caverns murdered [[renly-baratheon|Renly]]. After Stannis sailed north to save the Wall, [[cersei-lannister|Cersei]] sent [[loras-tyrell|Loras Tyrell]] to take the island; he stormed it at terrible cost. Dragonstone still guards the mouth of the Blackwater, though its true queen is across the world and its old magic sleeps in the stone.',
      ]},
    ],
    related: ['house-targaryen', 'house-baratheon', 'stannis-baratheon', 'daenerys-targaryen', 'melisandre', 'kings-landing'],
  },
  {
    slug: 'oldtown', name: 'Oldtown', epithet: 'The oldest city in Westeros, home of the Citadel', type: 'City', region: 'The Reach',
    ruler: 'House Hightower', allegiance: '[[house-hightower|House Hightower]]', founded: 'Age of Heroes (as ancient trade city)',
    map: 'the-south', mapCaption: 'Original schematic map of the South',
    summary: 'The ancient, elegant port city at the mouth of the Honeywine: second only to King’s Landing in size, crowned by the Hightower and home to the maesters of the Citadel.',
    sections: [
      { h: 'The Hightower and the Citadel', p: [
        'Oldtown is the oldest city in Westeros and its second largest, a port on the Honeywine in the far southwest of the Reach. It is dominated by the Hightower, a colossal stepped tower on Battle Isle at the mouth of the river, crowned by a great beacon that has burned without fail for generations. The city boasts the Starry Sept, the seat of the Faith until the Great Sept of Baelor was built, and the Citadel, the sprawling home of the order of maesters, where the learned forge their chains and study the mysteries of the world.',
        'The city is also a place of libraries, bookshops, sailors and fishwives: quieter and older than the capital, but no less dangerous below the surface. [[house-hightower|House Hightower]] rules it from the tower — or rather, Lord Leyton’s sons and daughters rule, while the old lord himself has not come down in more than ten years.',
      ]},
      { h: 'A refuge and a mystery', p: [
        'In A Feast for Crows, [[samwell-tarly|Samwell Tarly]] arrived at Oldtown with Gilly, the babe and the dying [[aemon-targaryen|Maester Aemon]], only for Aemon to die in Braavos on the way. Sam entered the Citadel as a novice and met Archmaester Marwyn, who soon set out for Meereen on a glass candle’s warning, leaving Sam to begin his maester’s training among the archmaesters.',
        'Oldtown’s future is uncertain: a novice with dangerous knowledge, the ironborn raiding up the Mander, and the Hightowers behind their walls. The city remembers the dragons and the Dance, and it has outlasted every king who ever threatened it.',
      ]},
    ],
    related: ['house-hightower', 'samwell-tarly', 'house-tyrell', 'orders-and-societies', 'aemon-targaryen', 'braavos'],
  },
  {
    slug: 'braavos', name: 'Braavos', epithet: 'The Secret City, home of the Iron Bank and the House of Black and White', type: 'City', region: 'Essos (Free Cities)',
    ruler: 'The Sealord and the magisters', allegiance: 'The Free City of Braavos', founded: 'By escaped slaves, centuries before the Doom',
    map: 'summer-sea', mapCaption: 'Original schematic map of the Summer Sea',
    summary: 'The richest and most powerful of the Free Cities, a city of canals and lagoons guarded by the colossal Titan, where the Iron Bank funds kings and the House of Black and White trains the Faceless Men.',
    sections: [
      { h: 'The city of a hundred isles', p: [
        'Braavos is a Free City built across a lagoon of a hundred islands and pulled together by canals and bridges, guarded by the towering bronze Titan that bestrides its harbour and by the swift swords of its bravos. It was founded by escaped slaves fleeing the Valyrian Freehold, and its people still celebrate the Unmasking and the Festival of the Titan, and remember that they were slaves before the dragonlords fell.',
        'The city’s power rests on trade, ships and the Iron Bank, the greatest bank in the known world, which lends to kings and princes and disciplines those who cannot pay. Its ruler is chosen by the city’s magisters and keyholders, and its customs are a maze of water dances, bravos and courtesans. Among its landmarks are the Sealord’s Palace, the Long Canal, the Isle of the Gods and the House of Black and White, the temple of the Many-Faced God.',
      ]},
      { h: 'Arya’s second home', p: [
        'For [[arya-stark|Arya Stark]], Braavos became a refuge and a prison. Sailing from Saltpans with the iron coin given her by Jaqen H’ghar, she came to the House of Black and White and was taken in as a novice by the Faceless Men. She sold oranges as Cat of the Canals, learned the water dance, and began to surrender her name to the Many-Faced God — while warging into Nymeria in her dreams and keeping a private list of names.',
        'Braavos also touches the rest of the story through its bankers, sailors and spies, who carry news and gold across the sea. [[aemon-targaryen|Maester Aemon]] died in Braavos before he could reach Daenerys, and Tycho Nestoris, the Iron Bank’s envoy, went to the Wall to treat with [[jon-snow|Jon Snow]]. The city keeps its own counsel, as free cities do.',
      ]},
    ],
    related: ['arya-stark', 'orders-and-societies', 'oldtown', 'meereen', 'jon-snow'],
  },
  {
    slug: 'meereen', name: 'Meereen', epithet: 'The Queen’s city of Slaver’s Bay', type: 'City', region: 'Slaver’s Bay, Essos',
    ruler: 'Queen Daenerys Targaryen, with Hizdahr zo Loraq as king', allegiance: '[[daenerys-targaryen|Daenerys Targaryen]]', founded: 'Ghiscari, rebuilt after Old Ghis fell',
    map: 'summer-sea', mapCaption: 'Original schematic map of the Summer Sea',
    summary: 'The largest and most defiant of the slaver cities of Slaver’s Bay, whose Great Pyramid became the seat of Daenerys Targaryen and the proving ground of her rule.',
    sections: [
      { h: 'The city of the Great Pyramid', p: [
        'Meereen stands at the mouth of the Skahazadhan in Slaver’s Bay, a sprawling city of brick and dust dominated by the Great Pyramid and its bronze harpy. It was one of the three slaver cities of Ghiscari blood, grown rich on the slave trade and on its fighting pits, where warriors and slaves fought for the crowd’s pleasure. The city’s noble families — the Great Masters — are haughty, wealthy and bitterly opposed to their conqueror.',
        '[[daenerys-targaryen|Daenerys Targaryen]] took Meereen after she freed Astapor and Yunkai, and made it her capital. She set up her court in the Great Pyramid, freed the slaves, and tried to learn how to rule a place that hated and needed her at once.',
      ]},
      { h: 'The knot of rule', p: [
        'In A Dance with Dragons Meereen is a city at war with itself. The Sons of the Harpy murder freedmen and Unsullied in the streets; the Yunkish armies and their sellswords besiege the walls; the pale mare plague enters the city; and Dany, to win peace, marries the noble Hizdahr zo Loraq and reopens the fighting pits. At Daznak’s Pit she mounts Drogon and flies away, leaving Meereen to her enemies.',
        'In her absence [[barristan-selmy|Barristan Selmy]] and the Shavepate seize Hizdahr and prepare to fight the besiegers, while [[quentyn-martell|Quentyn Martell]] dies trying to free the dragons. By the end of the book hosts are closing on Meereen from every side, the dragons are loose, and the city waits for its queen to come back — or for everything to burn.',
      ]},
    ],
    related: ['daenerys-targaryen', 'barristan-selmy', 'quentyn-martell', 'dragons', 'house-targaryen', 'sunspear'],
  },
];
