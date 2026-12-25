// Original schematic map: The South (the Riverlands, Vale, Westerlands, Reach, Stormlands, Crownlands and Dorne).
import {
  wrap, cartouche, compass, land, island, lake, river, road, marker, label, seaLabel, region,
  peaks, trees, waves, dunes,
} from './map-kit.mjs';

const LAND = `M74,16 L438,16 L438,44
C436,58 448,68 446,86
C440,98 426,106 436,120
C450,130 470,136 466,154
C456,166 440,170 446,186
C458,196 474,204 466,220
C452,228 436,232 442,248
C456,258 474,266 470,284
C458,292 440,296 434,308
C440,322 464,330 472,342
C484,352 486,366 472,376
C458,382 446,388 448,402
C458,414 478,418 480,432
C470,444 458,456 466,470
C478,480 488,494 482,510
C470,518 454,524 460,540
C470,552 486,562 480,578
C470,592 458,602 440,610
C416,620 390,628 364,636
C330,644 296,648 264,642
C226,636 192,622 162,612
C138,604 116,592 112,574
C108,554 124,540 132,520
C140,502 120,492 108,478
C96,464 104,446 118,434
C132,420 132,398 122,386
C110,374 90,372 78,358
C64,342 72,320 88,308
C102,296 106,278 92,264
C74,254 54,246 58,226
C64,210 82,198 78,180
C66,166 46,156 54,138
C62,122 78,114 78,98
C72,84 58,72 60,54
C62,40 68,26 74,16 Z`;

export function southMap() {
  const body = `
${land(LAND)}
${island('M440,322 C446,316 455,318 457,325 C453,332 443,332 439,327 Z', { w: 1.2 })}
${island('M477,446 C484,442 490,448 488,456 C482,462 475,457 474,451 Z', { w: 1.2 })}
${island('M62,568 C72,561 86,566 88,576 C80,586 64,582 58,576 Z', { w: 1.2 })}
${island('M52,428 C56,425 61,428 60,433 C56,437 52,434 52,428 Z', { filter: false })}
${island('M64,424 C68,421 72,424 71,429 C67,432 64,430 64,424 Z', { filter: false })}
${island('M72,434 C76,432 80,435 79,439 C75,442 72,439 72,434 Z', { filter: false })}
${island('M58,440 C62,438 66,440 65,444 C61,447 58,445 58,440 Z', { filter: false })}
${lake(292, 286, 15, 9, -8)}

${waves([[34, 292, .9, 70], [32, 350, .9, 75], [36, 414, .9, 75], [36, 476, .9, 75], [38, 536, .9, 75], [54, 626, .8, 30], [96, 650, .9, 10], [170, 660, .9, 0], [250, 666, .9, -4], [340, 662, .9, -10], [430, 640, .8, -25], [484, 192, .75, 80], [488, 266, .75, 80], [486, 586, .75, 65], [472, 650, .75, 45]])}

${river('M282,74 C270,102 262,132 254,164 C248,188 246,204 252,218')}
${river('M204,112 C226,136 242,156 254,178')}
${river('M120,150 C136,166 148,180 162,192')}
${river('M150,190 C176,192 204,188 226,196 C238,200 246,208 252,216')}
${river('M252,218 C292,224 340,228 382,232 C406,234 424,236 440,238')}
${river('M276,356 C306,344 338,330 368,326 C396,322 418,320 436,318')}
${river('M214,404 C192,410 178,414 166,416 C146,424 126,434 104,438')}
${river('M180,466 C160,480 148,492 138,506')}

${road('M292,78 C286,112 282,150 288,188 C296,232 322,264 356,282 C388,296 410,300 422,306 M420,306 C350,300 290,296 240,300 C180,304 120,306 88,304 M420,314 C380,340 340,364 292,390 C250,410 200,420 166,416 C146,450 140,486 138,506')}

${peaks([[352, 150, .9], [370, 138, .85], [390, 146, .9], [410, 158, .8], [376, 166, .8], [398, 172, .75], [344, 170, .7], [420, 176, .7], [214, 548, .8], [238, 558, .85], [264, 564, .8], [296, 552, .9], [322, 548, .8], [350, 534, .8], [376, 532, .75], [400, 538, .7], [118, 262, .7], [138, 270, .65], [156, 284, .6]])}
${trees([[118, 122, .85], [136, 112, .8], [152, 128, .85], [360, 330, .85], [376, 342, .8], [392, 334, .85], [406, 350, .8], [386, 362, .8], [418, 342, .75], [420, 446, .8], [436, 454, .8], [430, 466, .75], [208, 448, .8], [226, 460, .8], [244, 448, .75], [260, 464, .8]])}
${dunes([[260, 590], [290, 604], [322, 612], [354, 596], [384, 606], [276, 620], [336, 586], [300, 574]])}

${region(222, 120, 'THE RIVERLANDS', { size: 9.4, spacing: 2.2 })}
${region(372, 110, 'THE VALE', { size: 8.6, spacing: 2.2 })}
${region(104, 240, 'WESTERLANDS', { size: 7.6, spacing: 1.3 })}
${region(212, 380, 'THE REACH', { size: 10, spacing: 3 })}
${region(378, 392, 'THE STORMLANDS', { size: 7.8, spacing: 1.4 })}
${region(314, 600, 'DORNE', { size: 12, spacing: 4 })}
${region(378, 244, 'THE CROWNLANDS', { size: 7.2, spacing: 1.2 })}

${seaLabel(34, 100, 'IRONMAN’S BAY', { anchor: 'middle', size: 6.6, spacing: .9, rotate: 75 })}
${seaLabel(486, 182, 'THE NARROW SEA', { anchor: 'middle', size: 7, spacing: 1.1, rotate: 90 })}
${seaLabel(476, 404, 'SHIPBREAKER BAY', { anchor: 'middle', size: 6.6, spacing: .8, rotate: 80 })}
${seaLabel(300, 666, 'THE SUMMER SEA', { anchor: 'middle', size: 11, spacing: 3.2, weight: 700, opacity: .72 })}

${marker(284, 84, 'castle')}${label(290, 88, 'The Twins', { size: 8.4 })}
${marker(92, 118, 'town')}${label(98, 122, 'Seagard', { size: 8.2 })}
${marker(162, 194, 'castle')}${label(168, 198, 'Riverrun', { size: 9.6, weight: 700 })}
${marker(288, 272, 'ruin')}${label(296, 268, 'Harrenhal', { size: 8.8 })}
${label(310, 292, 'Gods Eye', { size: 6.8, italic: true, fill: '#3f5a5c' })}
${marker(350, 184, 'town')}${label(344, 188, 'Bloody Gate', { anchor: 'end', size: 7.4 })}
${marker(378, 164, 'castle')}${label(384, 160, 'The Eyrie', { size: 9.2, weight: 700 })}
${marker(434, 266, 'town')}${label(428, 262, 'Duskendale', { anchor: 'end', size: 8 })}
${marker(420, 306, 'capital')}${label(412, 311, 'King’s Landing', { anchor: 'end', size: 10.4, weight: 700 })}
${marker(448, 327, 'castle')}${label(480, 342, 'Dragonstone', { anchor: 'end', size: 7.2 })}
${marker(86, 298, 'castle')}${label(94, 294, 'Casterly Rock', { size: 9.4, weight: 700 })}
${marker(90, 312, 'town')}${label(96, 316, 'Lannisport', { size: 7.6 })}
${marker(158, 276, 'town')}${label(164, 280, 'Golden Tooth', { size: 7.2 })}
${marker(166, 416, 'castle')}${label(172, 412, 'Highgarden', { size: 10, weight: 700 })}
${marker(138, 506, 'city')}${label(146, 510, 'Oldtown', { size: 10, weight: 700 })}
${label(146, 522, 'the Citadel', { size: 7, italic: true, fill: '#6f5b43' })}
${marker(440, 412, 'castle')}${label(432, 416, 'Storm’s End', { anchor: 'end', size: 9.2, weight: 700 })}
${marker(458, 572, 'city')}${label(450, 568, 'Sunspear', { anchor: 'end', size: 9.8, weight: 700 })}
${marker(342, 556, 'town')}${label(348, 552, 'Yronwood', { size: 8 })}
${marker(172, 594, 'castle')}${label(180, 590, 'Starfall', { size: 8.2 })}
${label(74, 590, 'Arbor', { anchor: 'middle', size: 7.2 })}
${label(66, 450, 'Shield Islands', { anchor: 'middle', size: 6.5 })}
${label(487, 462, 'Tarth', { anchor: 'end', size: 6.8 })}

${compass(464, 88, 17)}
${cartouche('THE SOUTH', 280)}
${label(26, 676, 'Original schematic map — not from the novels', { size: 6.6, italic: true, fill: '#6f5b43', halo: 'none', haloW: 0, opacity: .75 })}
`;
  return wrap('Schematic map of The South', body);
}
