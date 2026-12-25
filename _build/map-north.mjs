// Original schematic map: The North (Westeros north of the Neck).
import {
  wrap, cartouche, compass, land, island, river, road, marker, label, seaLabel, region,
  peak, peaks, tree, trees, wave, waves,
} from './map-kit.mjs';

const LAND = `M16,16 L496,16 L496,104
C478,110 462,118 452,132
C440,142 446,154 460,160
C446,170 432,178 440,192
C454,204 474,206 478,222
C464,234 450,240 456,256
C468,264 478,278 468,292
C452,296 442,310 448,324
C460,336 470,348 458,362
C442,368 434,382 442,396
C454,406 466,420 456,434
C442,440 434,456 446,468
C464,476 474,492 466,510
C452,518 442,534 454,550
C468,560 478,578 470,598
C454,610 446,626 458,642
C470,652 476,664 472,684
L234,684
C232,662 218,648 232,628
C228,608 242,592 256,576
C250,560 236,548 222,530
C218,510 234,496 248,478
C234,464 218,476 200,468
C186,452 192,432 204,412
C190,400 176,410 158,402
C140,388 118,400 96,392
C108,374 128,368 142,352
C128,338 104,348 84,338
C92,320 114,314 128,300
C116,284 92,290 74,276
C86,260 104,256 120,240
C112,224 96,234 82,222
C70,206 78,188 100,176
C82,160 70,146 64,128
C50,118 34,112 16,104 Z`;

export function northMap() {
  const body = `
${land(LAND)}
${island('M86,246 C96,237 109,241 111,251 C105,260 91,261 85,254 Z')}
${island('M470,204 C478,200 486,204 486,212 C480,218 472,217 468,211 Z')}
${island('M468,222 C474,218 480,222 479,228 C474,233 468,230 468,222 Z', { filter: false })}
${island('M472,236 C478,234 482,238 481,242 C476,246 472,243 472,236 Z', { filter: false })}
${island('M72,588 C83,583 95,588 94,598 C84,604 72,600 68,593 Z')}
${island('M100,604 C111,600 123,604 122,613 C112,620 100,617 96,610 Z')}
${island('M56,620 C65,615 77,619 76,628 C67,634 57,630 53,625 Z')}
${island('M472,414 C479,412 484,417 482,423 C476,427 470,423 472,414 Z', { filter: false })}
${island('M480,426 C485,425 488,429 486,433 C481,436 478,432 480,426 Z', { filter: false })}

${waves([[44, 176, 1, -25], [68, 240, .9, -20], [50, 282, 1, -15], [40, 316, 1, -10], [54, 500, 1, -12], [120, 560, 1, -25], [186, 598, .9, 10], [250, 664, .8, -6], [482, 148, .8, 35], [478, 334, .8, 55], [476, 466, .8, 50], [482, 540, .8, 40]])}

${river('M258,342 C300,346 340,356 388,348 C412,344 430,346 448,344')}
${river('M306,270 C350,258 400,250 458,246')}
${river('M320,196 C360,186 410,176 446,170')}
${river('M260,420 C236,426 214,418 190,408 C176,404 166,404 158,402')}
${river('M292,560 C302,570 310,578 322,586', 1.1)}
${river('M270,590 C282,596 292,604 304,608', 1.1)}
${road('M262,172 C266,220 258,280 262,342 C270,400 286,460 300,520 C304,560 296,600 304,640 C306,656 304,670 304,684')}

${peaks([[318, 112, .85], [336, 122, .7], [284, 118, .66], [172, 156, .6], [188, 146, .7], [152, 148, .55], [448, 658, .8], [464, 668, .7], [432, 672, .65], [232, 660, .7], [216, 668, .6]])}
${trees([[112, 124, .9], [128, 116, .8], [142, 132, .9], [158, 120, .85], [174, 134, .9], [126, 142, .8], [150, 144, .75], [188, 122, .8], [198, 140, .85], [350, 110, .8], [364, 126, .85], [380, 116, .75], [336, 138, .8], [392, 134, .8], [300, 142, .7], [356, 142, .7],
  [172, 292, .95], [190, 282, .9], [206, 300, 1], [224, 286, .9], [240, 302, .95], [198, 316, .9], [214, 322, .85], [230, 310, .85], [246, 322, .9], [176, 310, .8], [182, 264, .8], [204, 262, .8], [220, 270, .85], [238, 262, .8], [250, 282, .75], [160, 276, .8], [232, 334, .8], [288, 326, .8],
  [300, 160, .7], [312, 172, .75], [332, 158, .7], [352, 156, .7], [366, 166, .7], [318, 630, .8], [336, 620, .8], [352, 632, .75], [326, 606, .7], [344, 602, .7], [360, 616, .75], [372, 634, .7], [376, 660, .6], [286, 646, .7]])}

<path d="M100,176 C170,164 260,154 456,166" fill="none" stroke="#3b4a50" stroke-width="9" stroke-linecap="round"/>
<path d="M100,176 C170,164 260,154 456,166" fill="none" stroke="#e9f3f4" stroke-width="4.5" stroke-linecap="round"/>
<path d="M100,176 C170,164 260,154 456,166" fill="none" stroke="#7fa3b0" stroke-width="1.2" stroke-dasharray="1 7" stroke-linecap="round"/>

${region(256, 90, 'THE LANDS BEYOND THE WALL', { size: 8.2, spacing: 2 })}
${region(212, 298, 'THE WOLFSWOOD', { size: 8, spacing: 1.6, rotate: -7 })}
${region(160, 360, 'THE RILLS', { size: 8.2, spacing: 1.8 })}
${region(286, 432, 'BARROWLANDS', { size: 8.4, spacing: 1.6, rotate: 12 })}
${label(240, 190, 'THE WALL', { anchor: 'middle', size: 9, spacing: 2.4, weight: 700, fill: '#2c3a40', halo: '#eaf2f1' })}

${seaLabel(70, 212, 'BAY OF ICE', { anchor: 'middle', size: 7.2, spacing: 1.1, rotate: -72 })}
${seaLabel(478, 128, 'BAY OF SEALS', { anchor: 'middle', size: 6.8, spacing: 1, rotate: 55 })}
${seaLabel(164, 594, 'IRONMAN’S BAY', { anchor: 'middle', size: 7, spacing: 1, rotate: -58 })}

${marker(128, 170, 'castle')}${label(122, 166, 'Shadow Tower', { anchor: 'end', size: 8.4 })}
${marker(258, 160, 'castle')}${label(258, 148, 'Castle Black', { anchor: 'middle', size: 9, weight: 700 })}
${marker(446, 164, 'castle')}${label(438, 150, 'Eastwatch-by-the-Sea', { anchor: 'end', size: 8.2 })}
${marker(338, 186, 'town')}${label(344, 189, 'Last Hearth', { size: 8.4 })}
${marker(398, 206, 'town')}${label(404, 209, 'Karhold', { size: 8.4 })}
${marker(145, 232, 'town')}${label(151, 235, 'Deepwood Motte', { size: 8.4 })}
${marker(98, 260, 'town')}${label(98, 280, 'Bear Island', { anchor: 'middle', size: 8 })}
${marker(262, 342, 'capital')}${label(272, 338, 'Winterfell', { size: 12, weight: 700 })}
${marker(200, 320, 'town')}${label(194, 323, 'Torrhen’s Square', { anchor: 'end', size: 8.4 })}
${marker(318, 292, 'castle')}${label(324, 295, 'The Dreadfort', { size: 8.8, weight: 700 })}
${marker(316, 314, 'town')}${label(322, 317, 'Hornwood', { size: 8.2 })}
${marker(446, 348, 'city')}${label(438, 344, 'White Harbor', { anchor: 'end', size: 8.8, weight: 700 })}
${marker(234, 410, 'town')}${label(240, 413, 'Barrowton', { size: 8.4 })}
${marker(300, 520, 'ruin')}${label(306, 516, 'Moat Cailin', { size: 8.6 })}
${marker(286, 572, 'castle')}${label(278, 576, 'Greywater Watch', { anchor: 'end', size: 8.4 })}
${marker(308, 650, 'castle')}${label(314, 654, 'The Twins', { size: 8.8 })}
${marker(76, 590, 'town')}${label(96, 630, 'Iron Islands', { anchor: 'middle', size: 8.8 })}
${label(478, 262, 'Skagos', { anchor: 'middle', size: 7.4 })}
${label(84, 228, 'Sea Dragon Point', { anchor: 'middle', size: 6.8, italic: true, fill: '#6f5b43' })}

${compass(48, 346, 17)}
${cartouche('THE NORTH', 280)}
${label(26, 676, 'Original schematic map — not from the novels', { size: 6.6, italic: true, fill: '#6f5b43', halo: 'none', haloW: 0, opacity: .75 })}
`;
  return wrap('Schematic map of The North', body);
}
