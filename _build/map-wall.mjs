// Original schematic map: the lands beyond the Wall.
import {
  wrap, cartouche, compass, land, river, trail, road, marker, label, seaLabel, region,
  peaks, trees, waves, iceCracks,
} from './map-kit.mjs';

const LAND = `M16,16 L496,16 L496,92
C482,104 468,120 472,136
C480,150 490,166 480,184
C466,194 452,210 460,228
C474,240 486,256 476,274
C462,284 448,294 452,312
C466,324 480,340 472,358
C458,368 444,380 450,398
C462,410 470,428 460,444
C446,454 434,468 438,486
C448,500 452,518 438,534
C424,544 418,562 424,578
C432,594 442,610 434,628
C424,642 414,652 412,668
C410,676 408,680 406,684
L104,684
C102,676 100,666 96,654
C86,640 78,626 84,610
C92,596 100,588 100,578
C88,564 72,548 68,530
C78,516 86,500 80,484
C66,474 48,462 46,444
C58,430 78,422 84,406
C72,394 50,384 46,366
C58,352 78,346 86,330
C72,318 50,306 48,286
C60,270 82,262 88,244
C72,232 50,220 54,200
C62,184 80,176 86,160
C72,148 56,136 58,118
C60,108 64,104 64,92
L16,86 Z`;

const FOREST = [[140, 286, .9], [160, 298, .9], [182, 280, .95], [204, 290, .9], [224, 276, .9], [244, 286, .9], [266, 272, .9], [288, 284, .9], [310, 296, .9], [330, 286, .9], [150, 314, .85], [176, 326, .9], [300, 326, .9], [322, 314, .85], [340, 334, .9], [134, 356, .85], [160, 368, .9], [182, 382, .9], [208, 394, .9], [232, 382, .9], [256, 396, .9], [282, 368, .9], [302, 390, .9], [324, 372, .9], [346, 394, .9], [358, 346, .85], [370, 378, .85], [378, 406, .85], [118, 392, .8], [196, 356, .8], [274, 336, .8], [228, 356, .8], [346, 358, .75], [162, 470, .8], [178, 486, .8], [146, 502, .75], [214, 492, .8], [154, 622, .8], [178, 664, .75], [350, 674, .75], [386, 674, .7]];

export function wallMap() {
  const body = `
${land(LAND)}

${iceCracks([[92, 118, .9], [150, 104, .8], [360, 112, .8], [412, 120, .9], [74, 150, .7], [440, 142, .75]])}
${waves([[484, 118, .8, 35], [484, 196, .8, 40], [486, 280, .8, 45], [482, 362, .8, 45], [472, 446, .8, 50], [44, 620, .8, -65], [52, 662, .8, -55], [480, 646, .8, 60], [456, 676, .7, 50], [68, 678, .7, -50]])}

${river('M246,124 C268,184 292,244 318,302 C340,352 366,404 398,448 C414,468 428,478 438,486')}
${river('M166,270 C200,280 236,292 276,294 C296,296 310,300 318,302', 1.2)}
${trail('M214,262 C236,250 256,240 276,230 C294,222 306,212 322,202')}

${peaks([[206, 200, .95], [228, 186, .9], [252, 192, 1], [278, 180, .95], [300, 196, 1], [318, 212, .9], [236, 216, .95], [264, 212, .9], [292, 224, .85], [334, 236, .9], [350, 256, .85], [250, 244, .85], [282, 248, .8], [196, 220, .8], [224, 232, .8], [330, 150, .8], [348, 158, .85], [360, 170, .75], [322, 136, .7], [350, 300, .7], [366, 312, .65]])}
${trees(FOREST)}

<path d="M100,578 C170,569 240,570 300,570 C350,570 390,574 424,578" fill="none" stroke="#3b4a50" stroke-width="10" stroke-linecap="round"/>
<path d="M100,578 C170,569 240,570 300,570 C350,570 390,574 424,578" fill="none" stroke="#e9f3f4" stroke-width="5" stroke-linecap="round"/>
<path d="M100,578 C170,569 240,570 300,570 C350,570 390,574 424,578" fill="none" stroke="#7fa3b0" stroke-width="1.2" stroke-dasharray="1 7" stroke-linecap="round"/>

${region(256, 92, 'THE LANDS OF ALWAYS WINTER', { size: 8.2, spacing: 2.2 })}
${region(114, 206, 'THE FROZEN SHORE', { size: 7.6, spacing: 1.4, rotate: 68, opacity: .85 })}
${region(236, 318, 'THE HAUNTED FOREST', { size: 9.6, spacing: 2.1, opacity: .86 })}
${region(362, 132, 'THE THENN', { size: 8, spacing: 1.5 })}
${region(316, 656, 'THE NORTH', { size: 10.2, spacing: 3 })}

${label(268, 166, 'THE FROSTFANGS', { anchor: 'middle', size: 9.8, spacing: 2.4, weight: 700, fill: '#8a7455', halo: 'none', haloW: 0, opacity: .86 })}
${label(308, 280, 'Milkwater', { size: 7.4, italic: true, fill: '#50707c', rotate: 69 })}
${label(212, 286, 'Antler River', { size: 6.8, italic: true, fill: '#50707c', rotate: 9 })}
${label(292, 246, 'Skirling Pass', { size: 7.2, italic: true, fill: '#6f5b43' })}
${seaLabel(46, 640, 'BAY OF ICE', { anchor: 'middle', size: 7, spacing: 1, rotate: -75 })}
${seaLabel(474, 616, 'BAY OF SEALS', { anchor: 'middle', size: 7, spacing: 1, rotate: 80 })}

${marker(152, 338, 'fort')}${label(152, 356, 'Fist of the First Men', { anchor: 'middle', size: 8.2 })}
${marker(128, 424, 'castle')}${label(136, 428, 'Craster’s Keep', { size: 8.6 })}
${marker(398, 432, 'ruin')}${label(390, 438, 'Hardhome', { anchor: 'end', size: 8.8, weight: 700 })}
${label(430, 472, 'Storrold’s Point', { anchor: 'end', size: 7.2, italic: true, fill: '#6f5b43' })}
${marker(188, 512, 'fort')}${label(196, 516, 'Greenseer’s cave', { size: 7.6, italic: true, fill: '#6f5b43' })}

${marker(128, 577, 'castle')}${label(122, 568, 'Shadow Tower', { anchor: 'end', size: 8.4 })}
${marker(258, 574, 'castle')}${label(258, 552, 'Castle Black', { anchor: 'middle', size: 9.6, weight: 700 })}
${marker(410, 577, 'castle')}${label(402, 560, 'Eastwatch-by-the-Sea', { anchor: 'end', size: 8.4 })}
${label(282, 598, 'THE WALL', { anchor: 'middle', size: 9.2, spacing: 2.6, weight: 700, fill: '#2c3a40', halo: '#eaf2f1' })}
${road('M244,588 C242,620 246,652 250,684')}
${label(236, 640, 'Kingsroad', { anchor: 'middle', size: 6.8, italic: true, fill: '#6f5b43', rotate: 82 })}

${compass(466, 90, 16)}
${cartouche('BEYOND THE WALL', 308)}
${label(26, 676, 'Original schematic map — not from the novels', { size: 6.6, italic: true, fill: '#6f5b43', halo: 'none', haloW: 0, opacity: .75 })}
`;
  return wrap('Schematic map of the lands Beyond the Wall', body);
}
