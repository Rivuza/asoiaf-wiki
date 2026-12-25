// Curated relationships and timelines for major point-of-view characters (Starks, Targaryens, Lannisters).
// Chapter appearances are derived automatically from chapter-data.json — not stored here.

export const characterExtrasA = {
  'eddard-stark': {
    relationships: [
      { slug: 'catelyn-stark', role: 'Wife', note: 'A match arranged after Brandon’s death that grew into a partnership of duty and trust while he ruled the North.' },
      { slug: 'jon-snow', role: 'Supposed bastard son', note: 'Raised at Winterfell beside Robb; Ned refused to name his mother and carried the secret to his grave.' },
      { slug: 'robert-baratheon', role: 'Foster-brother and king', note: 'Raised together at the Eyrie; their friendship survived rebellion but not Robert’s court.' },
      { slug: 'jon-arryn', role: 'Foster father', note: 'The honourable Hand whose suspicious death drew Ned south to investigate.' },
      { slug: 'lyanna-stark', role: 'Sister', note: 'Found dying at the Tower of Joy; her secret shaped the story Ned told about Jon Snow.' },
      { slug: 'petyr-baelish', role: 'Betrayer', note: 'Baelish’s lie about the dagger and his final treachery sealed Ned’s fate.' },
    ],
    timeline: [
      { when: '283 AC', title: 'Robert’s Rebellion', text: 'Joined Robert Baratheon against Aerys II, married Catelyn at Riverrun, and found Lyanna dying at the Tower of Joy.' },
      { when: '283–298 AC', title: 'Lord of Winterfell', text: 'Returned north with his sister’s bones and the infant Jon Snow, and ruled the North for fifteen years with a stern fairness that became legend.' },
      { when: '298 AC', title: 'Hand of the King', text: 'Accepted Robert’s summons to replace Jon Arryn as Hand and took his daughters south to King’s Landing.' },
      { when: '299 AC', title: 'The truth of the succession', text: 'Uncovered that Cersei’s children were fathered by Jaime and refused to help her seize the throne after Robert’s death.' },
      { when: '299 AC', title: 'Execution at the Great Sept', text: 'Betrayed by Petyr Baelish and the gold cloaks, he confessed to save his daughters and was beheaded with his own sword, Ice.' },
    ],
  },

  'catelyn-stark': {
    relationships: [
      { slug: 'eddard-stark', role: 'Husband', note: 'A cold, silent stranger when they married; she came to love him deeply and kept his hall and his gods.' },
      { slug: 'robb-stark', role: 'Eldest son', note: 'Her firstborn and the boy king she advised, crowned in the North after Ned’s death.' },
      { slug: 'sansa-stark', role: 'Daughter', note: 'Her eldest daughter, held hostage by the Lannisters in King’s Landing.' },
      { slug: 'arya-stark', role: 'Daughter', note: 'Her wild younger daughter, presumed dead after the Red Wedding.' },
      { slug: 'bran-stark', role: 'Son', note: 'Crippled as a boy and believed murdered when Theon took Winterfell.' },
      { slug: 'lysa-arryn', role: 'Sister', note: 'Her younger sister, Lady of the Vale, whom Catelyn visited for help after Bran’s fall.' },
    ],
    timeline: [
      { when: '283 AC', title: 'Marriage at Riverrun', text: 'Wed Eddard Stark after her betrothed Brandon was murdered by Aerys II, and bore him Robb, Sansa, Arya, Bran and Rickon.' },
      { when: '298 AC', title: 'The dagger and the Imp', text: 'Arrested Tyrion Lannister on the kingsroad on Petyr Baelish’s lie and carried him to the Eyrie for trial.' },
      { when: '299 AC', title: 'The Red Wedding', text: 'Murdered at the Twins during the wedding feast of her brother Edmure and Roslin Frey; her body was thrown into the Green Fork.' },
      { when: '299 AC', title: 'Lady Stoneheart', text: 'Beric Dondarrion gave her the last kiss at the cost of his own life, and she rose as Lady Stoneheart to lead the remnant of the Brotherhood Without Banners in a campaign of vengeance.' },
    ],
  },

  'sansa-stark': {
    relationships: [
      { slug: 'eddard-stark', role: 'Father', note: 'She shared his northern blood but dreamed of the southern songs he distrusted.' },
      { slug: 'catelyn-stark', role: 'Mother', note: 'Catelyn taught her the lady’s courtesies and needlework that became her armor.' },
      { slug: 'joffrey-baratheon', role: 'First betrothed', note: 'The golden prince she believed was from a song, until his cruelty made the cage real.' },
      { slug: 'tyrion-lannister', role: 'First husband', note: 'Forced on her as a Lannister claim to the North; he refused to consummate the marriage.' },
      { slug: 'petyr-baelish', role: 'Protector and schemer', note: 'Smuggled her from King’s Landing and remade her as his bastard daughter Alayne Stone.' },
      { slug: 'sandor-clegane', role: 'The Hound', note: 'A brutal, honest presence in the Red Keep who offered to take her home.' },
    ],
    timeline: [
      { when: '298 AC', title: 'Betrothed to Joffrey', text: 'Went to King’s Landing with her father and became engaged to the heir; after Ned’s arrest she was held as a hostage.' },
      { when: '299 AC', title: 'Set aside and married', text: 'Joffrey broke their betrothal for Margaery Tyrell, and Sansa was married to Tyrion Lannister though the marriage was never consummated.' },
      { when: '300 AC', title: 'Flight from the Purple Wedding', text: 'Joffrey died choking at his wedding feast and Petyr Baelish smuggled Sansa out of the capital.' },
      { when: '300 AC', title: 'Alayne Stone in the Vale', text: 'Taken to the Eyrie as Petyr’s bastard daughter, she learned his lessons in lying and watched Lysa Arryn fall through the Moon Door.' },
    ],
  },

  'arya-stark': {
    relationships: [
      { slug: 'eddard-stark', role: 'Father', note: 'The only parent who understood her wildness and gave her the lesson that the pack survives.' },
      { slug: 'catelyn-stark', role: 'Mother', note: 'Often exasperated by Arya’s ways, yet Arya remembers her fiercely.' },
      { slug: 'sansa-stark', role: 'Sister', note: 'Her opposite in every courtesy; the two were forced to find a wary understanding on the road.' },
      { slug: 'jon-snow', role: 'Half-brother', note: 'Her favourite sibling; he gave her a small sword, Needle, and told her to stick them with the pointy end.' },
      { slug: 'sandor-clegane', role: 'Traveling companion', note: 'The Hound took her for ransom and became an unwilling protector she could neither forgive nor forget.' },
      { slug: 'orders-and-societies', role: 'The Faceless Men', note: 'The servants of the Many-Faced God in Braavos, who trained her to set aside her name.' },
    ],
    timeline: [
      { when: '298 AC', title: 'Leaves Winterfell', text: 'Took sword lessons from Syrio Forel and escaped the Red Keep after Ned’s arrest, fleeing into the streets of King’s Landing.' },
      { when: '299 AC', title: 'Harrenhal and the Brotherhood', text: 'Served at Harrenhal, met Jaqen H’ghar and the Brotherhood Without Banners, and began her private list of names.' },
      { when: '299 AC', title: 'The Red Wedding', text: 'Witnessed her mother and brother murdered at the Twins, then travelled the riverlands with the Hound.' },
      { when: '300 AC', title: 'To Braavos', text: 'Sailed from Saltpans with Jaqen’s iron coin, entered the House of Black and White as an acolyte, and was blinded as part of her training.' },
    ],
  },

  'bran-stark': {
    relationships: [
      { slug: 'eddard-stark', role: 'Father', note: 'Taught him the old stories and the duty of the Stark name.' },
      { slug: 'catelyn-stark', role: 'Mother', note: 'Kept vigil over him after his fall and refused to believe he would remain a cripple.' },
      { slug: 'robb-stark', role: 'Brother', note: 'Left Bran as Prince of Winterfell when he marched south to war.' },
      { slug: 'rickon-stark', role: 'Brother', note: 'His wild, youngest brother, hidden with him in the crypts when Theon took Winterfell.' },
      { slug: 'jon-snow', role: 'Half-brother', note: 'The brother Bran remembers at the Wall even as his own road leads further north.' },
      { slug: 'jaime-lannister', role: 'The man who pushed him', note: 'Threw Bran from a tower to hide his affair with Cersei, leaving the boy crippled.' },
    ],
    timeline: [
      { when: '298 AC', title: 'The fall from the tower', text: 'Saw Jaime and Cersei together, was pushed from the broken tower, and woke crippled with no memory of the crime.' },
      { when: '299 AC', title: 'Prince of Winterfell', text: 'Held Winterfell while Robb was south; after Theon seized the castle, Bran and Rickon hid in the crypts and fled north with Osha and Hodor.' },
      { when: '300 AC', title: 'Beyond the Wall', text: 'Journeyed north with Jojen Reed, Meera Reed, Hodor and Summer, reached the cave of the greenseer, and began to learn the old magic.' },
    ],
  },

  'jon-snow': {
    relationships: [
      { slug: 'eddard-stark', role: 'Father (as he knew him)', note: 'The silent, honourable lord who raised Jon as his own and never named his mother.' },
      { slug: 'arya-stark', role: 'Half-sister', note: 'The sibling closest to him; he gave her Needle and she was the one who called him her brother without flinching.' },
      { slug: 'benjen-stark', role: 'Uncle', note: 'Ranger of the Night’s Watch who encouraged Jon to take the black, then vanished beyond the Wall.' },
      { slug: 'ygritte', role: 'Wildling lover', note: 'A spearwife of the free folk who taught him the ways of the wild and died in the attack on Castle Black.' },
      { slug: 'samwell-tarly', role: 'Sworn brother and friend', note: 'Steward, scholar and loyal friend who helped make Jon Lord Commander.' },
      { slug: 'nights-watch', role: 'His order', note: 'Sworn brother, steward, and eventually 998th Lord Commander of the Night’s Watch.' },
      { slug: 'mance-rayder', role: 'Adversary', note: 'King-Beyond-the-Wall who united the free folk against the Wall and was later spared from the fire by Jon’s switch with the glamoured Lord of Bones.' },
    ],
    timeline: [
      { when: '283 AC', title: 'Brought to Winterfell', text: 'Raised as Lord Eddard’s bastard beside Robb, Sansa, Arya, Bran and Rickon, never told who his mother was.' },
      { when: '298 AC', title: 'The black brothers', text: 'Took the black with Benjen’s encouragement, trained under Ser Alliser Thorne, and was made steward to Lord Commander Jeor Mormont.' },
      { when: '299 AC', title: 'The wildlings and the Wall', text: 'Lived among the free folk, fell in love with Ygritte, escaped the wildlings, and helped hold Castle Black against Mance Rayder.' },
      { when: '300 AC', title: 'Lord Commander', text: 'Elected 998th Lord Commander, let thousands of wildlings through the Wall and borrowed from the Iron Bank — before his own brothers stabbed him.' },
    ],
  },

  'daenerys-targaryen': {
    relationships: [
      { slug: 'viserys-targaryen', role: 'Brother', note: 'Sold her to Khal Drogo to buy an army; his cruelty and greed ended when Drogo crowned him with molten gold.' },
      { slug: 'rhaegar-targaryen', role: 'Brother', note: 'The silver prince who died at the Trident before she was born; his son Aegon was reportedly murdered in the sack of King’s Landing.' },
      { slug: 'khal-drogo', role: 'Husband', note: 'The Dothraki khal she was given to in marriage, and whom she came to love in her own way.' },
      { slug: 'jorah-mormont', role: 'Advisor', note: 'The exiled knight who served her from Qarth to Meereen, until she learned he had betrayed her to Varys.' },
      { slug: 'barristan-selmy', role: 'Queensguard', note: 'The old knight who revealed himself as Barristan the Bold and became her Lord Commander.' },
      { slug: 'dragons', role: 'Her children', note: 'Drogon, Rhaegal and Viserion, hatched from stone eggs on Khal Drogo’s pyre.' },
      { slug: 'meereen', role: 'Her city', note: 'The conquered slaver city she chose to rule and reform rather than abandon for Westeros.' },
    ],
    timeline: [
      { when: '284 AC', title: 'Stormborn', text: 'Born on Dragonstone during a great storm as Robert’s rebellion neared its end; she fled into exile with her brother Viserys.' },
      { when: '298 AC', title: 'The birth of dragons', text: 'After Khal Drogo’s death she burned his body with Mirri Maz Duur and walked into the pyre, emerging with three living dragons.' },
      { when: '299 AC', title: 'Slaver’s Bay', text: 'Took Astapor, Yunkai and Meereen, freeing slaves and choosing to stay and rule in Meereen rather than sail for Westeros.' },
      { when: '300 AC', title: 'Daznak’s Pit', text: 'Married Hizdahr zo Loraq for peace and reopened the fighting pits; when the Sons of the Harpy struck, she mounted Drogon and flew from the city.' },
    ],
  },

  'tyrion-lannister': {
    relationships: [
      { slug: 'tywin-lannister', role: 'Father', note: 'Never forgave Tyrion for Joanna’s death in childbirth; Tyrion ended his life with a crossbow bolt.' },
      { slug: 'cersei-lannister', role: 'Sister', note: 'Mutual loathing from childhood; she blamed him for their mother’s death and he never stopped needling her.' },
      { slug: 'jaime-lannister', role: 'Brother', note: 'The only Lannister who treated him with real affection, despite the secret that Tysha was not what he claimed.' },
      { slug: 'sansa-stark', role: 'Wife', note: 'Married against both their wills as a Lannister claim to the North; he refused to touch her.' },
      { slug: 'daenerys-targaryen', role: 'Queen he seeks', note: 'Fled west and then east to offer his wit and knowledge to the Mother of Dragons.' },
      { slug: 'jorah-mormont', role: 'Traveling companion', note: 'Hired Tyrion to guide him to Daenerys, then abducted him and sold him to slavers.' },
    ],
    timeline: [
      { when: '273 AC', title: 'Born at Casterly Rock', text: 'Born a dwarf; his mother Joanna died in childbirth and his father Tywin never forgave him.' },
      { when: '298 AC', title: 'The Imp on trial', text: 'Captured by Catelyn Tully and tried at the Eyrie, he survived through Bronn’s sword and a trial by combat.' },
      { when: '299 AC', title: 'The Battle of the Blackwater', text: 'Served as Hand to Joffrey, saved King’s Landing with wildfire and a chain, and was wounded in the battle.' },
      { when: '300 AC', title: 'The trial and the crossbow', text: 'Falsely accused of Joffrey’s murder, lost his trial by combat when Oberyn Martell died, was freed by Jaime, and killed Shae and Tywin before fleeing into exile.' },
      { when: '300 AC', title: 'Exile in Essos', text: 'Traveled east, was captured by slavers, and made his way toward Daenerys Targaryen’s court in Meereen.' },
    ],
  },

  'jaime-lannister': {
    relationships: [
      { slug: 'cersei-lannister', role: 'Twin sister and lover', note: 'The bond that defined his life, and the secret Bran Stark saw from a tower window.' },
      { slug: 'tywin-lannister', role: 'Father', note: 'The great lion who saw Jaime as his golden heir and never forgave him for joining the Kingsguard.' },
      { slug: 'tyrion-lannister', role: 'Brother', note: 'The one person Jaime protected without expecting anything in return, even when it cost him his father.' },
      { slug: 'aerys-ii-targaryen', role: 'King he slew', note: 'He broke his Kingsguard oath to stop Aerys from burning King’s Landing with wildfire, and carried the name Kingslayer ever after.' },
      { slug: 'brienne-of-tarth', role: 'Traveling companion', note: 'The unlikely partner who saw him without his sword hand and returned his faith in honour.' },
      { slug: 'robert-baratheon', role: 'King he served', note: 'Served alongside Robert in the Kingsguard while hating the king he had helped crown.' },
    ],
    timeline: [
      { when: '283 AC', title: 'The Kingslayer', text: 'Killed Aerys II in the Red Keep as Tywin’s army sacked King’s Landing; spent his life living down the oath he broke.' },
      { when: '298 AC', title: 'The broken boy', text: 'Pushed Bran Stark from a tower after the boy saw him with Cersei, then later fought Ned Stark’s men in the streets of King’s Landing.' },
      { when: '299 AC', title: 'The Whispering Wood', text: 'Captured by Robb Stark and held at Riverrun; lost his sword hand to the Brave Companions while being escorted back toward King’s Landing.' },
      { when: '300 AC', title: 'The road with Brienne', text: 'Returned to King’s Landing with Brienne of Tarth, became Lord Commander of the Kingsguard, freed Tyrion before the execution, and later rode to Riverrun.' },
    ],
  },

  'cersei-lannister': {
    relationships: [
      { slug: 'jaime-lannister', role: 'Twin brother and lover', note: 'Her other half and the father of all three of her children.' },
      { slug: 'tywin-lannister', role: 'Father', note: 'Tywin saw her as a political asset to be married off, a lesson in power she never forgot.' },
      { slug: 'robert-baratheon', role: 'Husband', note: 'Married after his rebellion; she despised him and their marriage was a cold, bitter contest.' },
      { slug: 'joffrey-baratheon', role: 'Son', note: 'Her firstborn and the king she indulged and defended until his poisoning at the Purple Wedding.' },
      { slug: 'tommen-baratheon', role: 'Son', note: 'Her second son and the boy king she ruled through as regent.' },
      { slug: 'myrcella-baratheon', role: 'Daughter', note: 'Her only daughter, sent to Dorne as a peace offering.' },
      { slug: 'margaery-tyrell', role: 'Rival queen', note: 'The young Tyrell queen she saw as a threat to her sons and her power.' },
    ],
    timeline: [
      { when: '266 AC', title: 'Born at Casterly Rock', text: 'Twin sister to Jaime; Tywin groomed her for a royal marriage and taught her that power was the only safety.' },
      { when: '283 AC', title: 'Queen of the Seven Kingdoms', text: 'Married Robert Baratheon after his rebellion; her three children were fathered by Jaime, not the king.' },
      { when: '298 AC', title: 'Regent for Joffrey', text: 'Took power after Robert’s death; Joffrey’s short reign ended with his poisoning at the Purple Wedding.' },
      { when: '300 AC', title: 'Regent for Tommen', text: 'Ruled through her younger son, plotted against the Tyrells, rearmed the Faith Militant, and was arrested on charges of incest and treason.' },
      { when: '300 AC', title: 'The walk of atonement', text: 'Confessed before the Faith, walked naked through King’s Landing in penance, and waited for a trial by combat.' },
    ],
  },
};
