// Original schematic map: the lands of the Summer Sea (Essos and the waters to its south).
import {
  wrap, cartouche, compass, land, island, river, trail, marker, label, seaLabel, region,
  trees, dunes, waves,
} from './map-kit.mjs';

const LAND = `M16,16 L496,16 L496,342
C480,340 466,336 452,340
C438,344 424,354 410,350
C396,346 388,334 372,336
C356,338 344,352 328,354
C312,356 300,346 284,348
C268,350 256,362 242,362
C228,362 214,354 198,348
C182,342 168,334 154,326
C138,318 126,304 110,296
C94,288 84,270 68,258
C50,244 34,226 16,208 Z`;

const PENINSULA = `M254,356 C258,372 264,394 280,406 C296,418 316,410 328,398 C338,386 342,368 350,348 L326,352 L308,354 L284,346 L268,350 Z`;

export function summerMap() {
  const body = `
${land(LAND)}
${island(PENINSULA, { w: 1.5 })}
${island('M58,252 C68,246 82,250 86,260 C80,270 64,270 56,262 Z', { w: 1.3 })}
${island('M100,356 C110,350 124,354 126,364 C118,374 102,372 98,364 Z', { w: 1.3 })}
${island('M286,414 C294,410 302,414 302,422 C296,428 288,426 284,420 Z', { filter: false })}
${island('M314,410 C322,406 330,410 330,418 C324,424 316,422 312,416 Z', { filter: false })}
${island('M258,424 C265,420 273,424 273,432 C267,438 259,436 256,430 Z', { filter: false })}
${island('M330,438 C337,434 345,438 345,446 C339,452 331,450 328,444 Z', { filter: false })}
${island('M444,396 C453,390 466,394 468,404 C460,414 446,410 442,402 Z', { w: 1.3 })}
${island('M162,550 C170,544 182,548 184,556 C178,566 164,564 160,558 Z', { w: 1.1 })}
${island('M82,588 C100,574 128,578 136,596 C144,614 126,630 102,628 C82,626 70,608 82,588 Z', { w: 1.5 })}
${island('M172,616 C184,606 204,610 210,624 C206,638 186,644 172,634 C164,628 164,622 172,616 Z', { w: 1.3 })}
${island('M254,636 C262,628 276,632 279,642 C274,652 260,654 254,646 Z', { w: 1.1 })}
${island('M326,660 C332,654 342,657 344,665 C339,672 330,672 326,666 Z', { w: 1.1 })}

${waves([[38, 300, .9, 35], [34, 390, .9, 70], [44, 476, .9, 65], [58, 548, .85, 35], [216, 502, .9, -5], [300, 508, .9, 0], [392, 492, .85, 15], [462, 548, .9, 25], [214, 672, .9, -8], [376, 606, .85, 5], [456, 636, .85, 20], [228, 574, .8, 0], [398, 444, .8, 15], [298, 566, .8, 10]])}

${river('M198,174 C202,210 190,238 198,268 C206,296 214,322 212,350', 1.6)}
${river('M232,212 C226,244 218,272 204,292', 1.1)}
${river('M264,192 C250,218 238,244 224,258', 1)}
${river('M372,286 C366,304 360,320 358,336', 1)}
${river('M430,286 C428,304 426,322 426,340', 1)}

${trail('M72,260 C94,276 112,294 138,310 C164,326 188,338 212,350')}
${trail('M212,350 C242,350 264,346 286,352 C310,358 332,352 354,344 C372,338 388,332 406,326 C428,320 450,330 468,334')}
${trail('M212,350 C204,322 192,294 190,264 C188,238 196,208 202,184')}
${trail('M310,170 C324,190 334,216 342,244 C350,268 360,294 372,318 C384,340 402,364 420,386')}

${trees([[44, 236, .8], [54, 230, .75], [132, 288, .8], [146, 280, .8], [158, 292, .75], [246, 196, .8], [258, 206, .75], [270, 192, .8], [232, 160, .75], [244, 168, .7], [292, 154, .75], [302, 166, .7], [404, 250, .75], [416, 260, .7], [392, 232, .7]])}
${dunes([[446, 258, .9], [460, 248, .85], [474, 266, .9], [458, 280, .85], [444, 292, .8], [470, 300, .8], [452, 312, .8], [478, 210, .85], [464, 196, .8], [438, 224, .75]])}

${region(286, 90, 'THE DOTHRAKI SEA', { size: 10.2, spacing: 3 })}
${region(384, 246, 'LHAZAR', { size: 8, spacing: 1.8 })}
${region(458, 206, 'THE RED WASTE', { size: 7.4, spacing: 1.2, rotate: 8 })}

${seaLabel(38, 400, 'THE NARROW SEA', { anchor: 'middle', size: 7.2, spacing: 1.1, rotate: 72 })}
${seaLabel(392, 402, 'SLAVER’S BAY', { anchor: 'middle', size: 7.4, spacing: 1.5, rotate: 14 })}
${seaLabel(344, 466, 'THE SMOKING SEA', { anchor: 'middle', size: 6.8, spacing: 1.2, rotate: -8 })}
${seaLabel(214, 538, 'THE SUMMER SEA', { anchor: 'middle', size: 18, spacing: 5, weight: 700, opacity: .55 })}
${region(128, 664, 'THE SUMMER ISLANDS', { size: 8, spacing: 1.8 })}
${label(182, 214, 'The Rhoyne', { size: 7, italic: true, fill: '#50707c', rotate: 68 })}

${marker(74, 258, 'city')}${label(74, 242, 'Braavos', { anchor: 'middle', size: 9.4, weight: 700 })}
${marker(108, 292, 'city')}${label(112, 286, 'Pentos', { size: 8.8, weight: 700 })}
${marker(152, 316, 'town')}${label(158, 312, 'Myr', { size: 8.4 })}
${marker(110, 360, 'town')}${label(102, 368, 'Tyrosh', { anchor: 'end', size: 8 })}
${marker(122, 366, 'town')}${label(130, 374, 'Lys', { size: 7.8 })}
${marker(212, 350, 'city')}${label(206, 342, 'Volantis', { anchor: 'end', size: 9.2, weight: 700 })}
${marker(252, 186, 'town')}${label(258, 182, 'Qohor', { size: 8.2 })}
${marker(206, 172, 'town')}${label(200, 168, 'Norvos', { anchor: 'end', size: 8.2 })}
${marker(338, 206, 'town')}${label(338, 200, 'Vaes Dothrak', { anchor: 'middle', size: 8.4, weight: 700 })}
${marker(348, 344, 'city')}${label(342, 360, 'Astapor', { anchor: 'end', size: 8.4, weight: 700 })}
${marker(380, 332, 'town')}${label(382, 322, 'Yunkai', { anchor: 'middle', size: 8.4 })}
${marker(412, 326, 'city')}${label(416, 314, 'Meereen', { anchor: 'middle', size: 9.6, weight: 700 })}
${marker(466, 334, 'city')}${label(464, 320, 'Qarth', { anchor: 'middle', size: 9.4, weight: 700 })}
${marker(456, 400, 'town')}${label(456, 418, 'New Ghis', { anchor: 'middle', size: 7.6 })}
${marker(286, 392, 'ruin')}${label(286, 384, 'Valyria', { anchor: 'middle', size: 8.2, weight: 700 })}
${marker(268, 330, 'ruin')}${label(262, 326, 'Mantarys', { anchor: 'end', size: 7.2 })}
${marker(296, 336, 'town')}${label(300, 330, 'Tolos', { size: 7.2 })}
${marker(300, 350, 'town')}${label(306, 356, 'Elyria', { size: 7.2 })}
${label(174, 580, 'Naath', { anchor: 'middle', size: 7.8, italic: true, fill: '#6f5b43' })}

${compass(466, 96, 17)}
${cartouche('THE SUMMER SEA', 290)}
${label(26, 676, 'Original schematic map — not from the novels', { size: 6.6, italic: true, fill: '#6f5b43', halo: 'none', haloW: 0, opacity: .75 })}
`;
  return wrap('Schematic map of the Lands of the Summer Sea', body);
}
