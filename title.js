/* The title of the Garden Planner: written, sown and washed green.

   The sower (source/title-sower-2.py.txt) read the letters of the page's headline face, Newsreader, in its italic.
   For every letter it kept the lines a pen would follow to write it, in the order and direction it would write them,
   and a row of dots along each line, large where the stroke is wide and small on hairlines. This file only draws
   them: 24 pen lines and 300 dots, as one picture that scales with the size of the heading. The words
   themselves stay in the heading as text.

   At rest the title is dots and nothing else, in the heading's green.
   On a first visit the letters are written stroke by stroke, each stroke in a flower colour, and dots drop along the
   line as it goes; then green washes through from the left: the pen lines go, every dot's colour thins to a pale leaf
   tint and deepens into the green, and stays there. Where the pointer passes, the colours and the pen lines come back
   under it and drain away behind it. A tap sends one ring of colour out from the finger. With reduced motion nothing
   moves or changes colour.

   The drawing is kept light: a frame asks the browser nothing it does not need, a dot's colour is written outright,
   and the dots grow in place (see GROW). None of that changes what is seen. */
(function () {
  if (!window.customElements || customElements.get('sown-title')) return;
  // Per word: w, how wide it sets; b, the shapes of its letters; s, its pen strokes in writing order, each
  // [line, start, end, dots]: start and end in thousandths of the time the word takes, dots as x, y, radius * 10
  // and how far along the stroke (hundredths). Units: thousandths of the type size, y down from the baseline.
  var WORDS = [{"w":3199,"b":[],"s":[["M695 -488c-1-18-3-35-4-53c-1-17 0-36-2-54c-2-17-7-33-17-44c-11-10-27-14-43-18c-71-14-148-14-217 8c-134 41-238 161-267 300c-15 70-11 145 19 209c14 32 36 62 64 82c28 21 64 32 98 38c37 7 71 8 109 4c36-4 75-13 98-36c24-24 32-62 42-96c9-36 18-66 21-104",0,116,[695,-480,148,0,694,-508,149,2,693,-540,161,4,688,-580,210,6,681,-631,249,9,633,-655,220,13,589,-664,191,15,550,-666,179,18,510,-666,183,20,471,-662,185,22,430,-654,188,24,388,-639,205,27,344,-620,238,30,296,-589,277,33,243,-544,324,37,196,-479,383,42,154,-392,423,48,138,-290,453,54,147,-184,444,60,184,-98,364,65,238,-52,274,70,290,-27,220,73,335,-18,207,76,377,-14,184,78,417,-16,178,80,457,-20,197,83,499,-29,209,85,547,-69,322,89,577,-155,450,94,595,-251,402,100]],["M490 -292c21 0 42 1 61 9c18 7 35 21 53 21c8 0 17-4 26-8c10-5 19-10 29-13c19-7 39-7 59-12",136,168,[530,-288,149,21,651,-281,148,68]],["M1154 -369c-24-26-65-54-104-57c-39-3-75 18-106 43c-61 51-100 120-124 197c-12 38-21 78-6 113c6 17 18 32 36 35c9 2 19 0 29-3c10-2 20-5 29-9c38-14 66-40 91-72c12-15 24-32 40-43c15-10 36-14 51 0",199,274,[1150,-372,164,0,1122,-398,141,4,1089,-416,142,8,1052,-425,148,12,1011,-421,193,17,962,-399,251,23,910,-352,326,30,861,-282,375,39,822,-194,413,49,806,-99,407,60,858,-39,224,70,906,-48,161,75,941,-65,145,79,971,-90,143,83,996,-118,148,87,1020,-148,141,91,1052,-171,141,96]],["M1220 -433c-19 14-39 32-52 53c-13 20-19 43-26 66c-14 47-33 93-47 139c-7 23-12 47-16 73c-2 13-4 26 0 37c3 8 10 15 19 18c20 6 48-7 69-21c21-14 35-29 55-48",294,350,[1200,-417,141,8,1142,-306,412,29,1106,-205,403,46,1082,-128,352,59,1081,-53,251,71,1130,-50,153,80,1163,-66,141,86,1191,-87,150,92]],["M1300 -306c13-23 26-47 44-66c19-18 43-31 71-36c8-1 15-2 22-1c5 1 9 3 12 6c6 7 7 19 7 30c-1 28-5 55-11 82c-12 51-31 98-45 149c-15 51-25 106-79 127",381,440,[1331,-355,142,11,1349,-377,145,15,1371,-393,142,19,1404,-404,177,24,1457,-391,319,34,1448,-319,343,46,1429,-237,378,59,1401,-148,387,72,1376,-68,322,85,1342,-28,149,93]],["M1437 -252c29 8 50-11 67-32c16-23 28-48 46-69c18-20 41-37 69-45c23-7 50-9 57 17",459,494,[1519,-310,147,33,1543,-344,141,46,1572,-375,149,58,1612,-395,163,71,1675,-369,344,100]],["M2104 -373c-24-25-66-52-105-55c-39-3-75 17-105 42c-61 50-99 120-124 196c-12 39-21 79-7 116c7 17 18 33 35 36c9 2 20 0 30-3c10-2 20-5 29-8c37-14 67-40 92-71c12-16 23-33 40-43c15-10 35-13 51 1",526,601,[2104,-373,175,0,2073,-400,147,4,2040,-416,145,8,2004,-427,143,12,1962,-425,192,17,1913,-403,245,23,1863,-356,323,30,1810,-287,359,39,1773,-202,394,49,1756,-104,411,59,1804,-38,235,69,1853,-48,157,75,1890,-64,148,79,1918,-89,142,83,1945,-116,148,87,1970,-146,140,91,2002,-169,141,96]],["M2256 -702c-13 13-32 23-46 36c-13 13-22 28-27 45c-6 17-7 37-11 56c-3 18-8 35-14 52c-12 35-25 69-36 104c-11 34-20 68-31 102c-22 69-52 135-62 211c-2 18-4 36 7 45c5 4 13 7 21 7c9 0 19-3 28-6c18-7 33-17 47-28c14-12 29-24 42-38",620,694,[2234,-684,149,6,2205,-659,249,10,2178,-597,368,17,2157,-512,400,27,2130,-423,403,37,2091,-307,392,51,2059,-205,400,62,2034,-122,358,72,2033,-53,235,80,2081,-48,159,86,2113,-66,150,90,2142,-86,144,94]],["M2317 -250c19 22 44 21 68 16c24-5 47-13 71-23c48-20 101-45 109-93c4-23-2-52-19-69c-17-17-45-22-70-18c-50 6-90 45-119 87c-27 41-43 86-53 136c-10 51-14 108 17 146c7 10 17 19 29 25c11 5 23 9 35 10c26 3 53-2 76-12c47-19 82-57 104-104",725,817,[2347,-231,145,3,2377,-232,148,6,2408,-240,140,8,2439,-250,154,11,2470,-264,172,14,2507,-281,195,17,2548,-311,256,21,2567,-370,283,26,2548,-419,191,31,2514,-436,153,34,2482,-437,148,36,2450,-430,142,39,2420,-415,156,42,2389,-389,196,45,2356,-350,265,49,2323,-288,328,55,2300,-209,390,62,2299,-116,424,69,2347,-41,328,77,2413,-34,240,82,2459,-43,188,86,2491,-60,158,89,2514,-78,142,91,2534,-100,149,93]],["M2668 -305c11-23 25-48 44-66c18-19 41-31 69-36c8-2 16-3 23-2c5 0 10 2 13 5c7 6 7 17 7 29c-1 27-6 54-12 81c-12 51-29 99-43 151c-15 51-26 105-79 128",848,907,[2701,-358,149,12,2722,-381,142,16,2752,-398,160,22,2794,-408,220,28,2822,-355,332,41,2808,-278,330,52,2780,-189,396,66,2751,-93,392,81,2711,-28,141,93]],["M2800 -237c41 13 62-22 83-54c23-34 45-66 77-87c15-10 32-17 51-23c19-6 39-10 55-4c7 3 14 9 17 16c4 7 5 16 5 25c1 19-2 38-6 57c-18 73-60 136-74 212c-3 17-5 36 7 45c6 4 16 6 25 6c10-1 19-4 28-7c36-15 62-41 90-67",926,1000,[2826,-235,148,3,2870,-271,144,10,2890,-302,140,14,2914,-334,144,18,2938,-362,144,22,2970,-385,144,26,3009,-398,185,30,3070,-404,315,37,3084,-324,357,48,3058,-236,381,58,3022,-149,397,68,3006,-65,292,77,3057,-49,161,85,3092,-63,143,89,3120,-84,140,93]]]},{"w":3417,"b":[],"s":[["M-5 -12c21-5 42-4 62-9c10-2 20-6 30-11c9-5 18-10 27-12c8-2 16-2 24 1c9 3 18 10 27 15c18 10 38 14 59 14",0,29,[44,-19,143,25,77,-26,153,36,182,-21,141,80]],["M288 -627c-4 25-9 50-16 75c-5 24-12 47-19 71c-14 47-28 94-43 141c-30 94-63 187-81 284",45,94,[287,-629,418,0,266,-534,460,16,238,-440,447,33,211,-342,456,50,179,-245,458,67,150,-150,460,84,127,-54,430,100]],["M192 -667c21 3 43 1 62 12c9 6 17 14 26 17c8 3 16 1 24-2c19-5 40-13 60-16c22-3 43-1 65 0c42 3 90 4 123 27c33 23 51 66 53 108c4 86-58 166-137 191c-40 13-85 11-129 13c-44 2-88 7-120-29",110,183,[233,-663,146,6,347,-656,192,19,391,-656,185,23,434,-655,187,27,477,-653,189,31,523,-641,212,36,574,-609,301,42,606,-531,394,50,589,-437,374,59,543,-374,289,67,493,-341,234,73,447,-326,190,78,403,-320,186,82,362,-315,188,86,320,-316,179,90,278,-318,194,94]],["M932 -703c-6 7-13 14-22 20c-8 5-18 10-25 16c-14 12-19 30-23 47c-10 36-20 73-31 109c-21 71-43 142-66 212c-23 71-47 141-61 215c-2 9-3 19 1 26c3 7 10 12 18 14c17 7 36 1 53-7c35-16 63-38 89-66",209,277,[911,-685,148,5,877,-657,259,10,853,-588,380,18,831,-497,404,28,800,-406,392,38,769,-318,396,48,744,-229,386,58,716,-140,386,68,705,-61,290,77,750,-45,167,84,779,-53,142,87,805,-65,145,90,826,-81,146,93]],["M1319 -369c-25-25-66-54-105-57c-38-3-75 17-105 42c-62 51-100 120-125 197c-12 39-21 80-5 116c7 16 19 32 37 34c9 1 19-2 29-4c11-3 20-6 29-10c38-15 67-42 92-74c12-15 23-32 39-43c15-10 35-14 49 1",303,372,[1315,-373,170,0,1284,-398,146,5,1251,-415,140,9,1214,-426,147,13,1171,-422,192,17,1121,-394,254,23,1069,-343,334,31,1020,-272,379,40,984,-189,386,50,972,-92,392,60,1029,-40,208,70,1074,-50,150,75,1108,-68,148,79,1137,-92,140,83,1162,-121,141,87,1186,-150,146,91,1209,-170,144,94]],["M1384 -433c-20 14-40 33-53 54c-13 21-18 45-26 68c-14 47-33 92-46 139c-7 23-13 47-16 73c-2 13-3 26 1 36c4 8 12 14 21 16c20 5 48-9 69-23c21-15 35-30 56-49",388,438,[1363,-416,150,8,1303,-302,417,29,1269,-203,399,46,1247,-132,352,58,1245,-57,252,70,1293,-50,152,79,1325,-64,140,85,1352,-84,142,90]],["M1464 -305c12-23 25-48 44-66c18-19 41-31 69-36c8-2 16-3 23-2c5 0 10 2 13 5c7 6 7 17 7 29c-1 27-6 54-12 81c-12 51-29 99-44 151c-14 51-26 105-78 128",465,518,[1496,-358,142,12,1518,-381,148,16,1547,-398,160,22,1589,-409,217,28,1619,-356,332,41,1604,-279,336,52,1578,-188,398,66,1549,-95,388,81,1508,-28,142,93]],["M1596 -237c41 13 62-22 83-54c22-34 45-66 76-87c16-10 33-17 52-23c19-6 39-10 55-4c7 3 14 9 17 16c4 7 5 16 5 25c1 19-2 38-7 57c-17 73-59 136-73 212c-4 17-5 36 7 45c6 4 16 6 25 6c10-1 19-4 27-7c37-15 63-41 91-67",534,600,[1622,-236,140,3,1662,-265,148,9,1682,-296,148,13,1703,-326,150,17,1728,-354,144,21,1756,-378,146,25,1792,-396,168,29,1839,-406,240,34,1881,-347,373,45,1862,-255,388,55,1828,-167,400,66,1802,-83,347,75,1851,-48,161,85,1886,-63,146,89,1917,-83,149,93]],["M2033 -305c13-22 26-47 44-66c18-19 42-30 70-36c7-2 15-3 22-3c6 1 11 2 15 5c7 6 7 17 6 29c-1 27-6 54-12 80c-12 52-29 101-43 153c-15 51-26 105-79 128",627,680,[2064,-356,150,12,2086,-379,144,16,2115,-398,161,21,2154,-407,211,27,2190,-360,338,40,2174,-282,342,52,2147,-190,392,66,2119,-96,372,80,2077,-29,147,93]],["M2167 -240c41 15 62-22 84-54c22-33 43-61 75-83c31-22 72-37 105-26c8 3 16 7 20 14c4 7 4 16 4 25c0 19-3 38-7 56c-18 72-58 134-74 210c-4 17-6 36 6 46c6 5 15 8 24 8c10 0 19-3 27-6c36-15 64-39 91-66",696,762,[2192,-237,142,3,2238,-275,140,10,2259,-306,145,14,2282,-337,142,18,2309,-365,148,22,2341,-388,148,27,2384,-402,184,32,2452,-387,380,41,2447,-295,369,51,2410,-207,391,61,2379,-120,369,72,2383,-48,212,81,2429,-50,157,86,2463,-67,143,90,2492,-89,144,94]],["M2669 -250c16 25 44 22 69 16c25-5 47-14 70-23c47-19 102-43 111-91c5-24-2-54-19-71c-17-18-45-22-70-18c-52 7-92 46-120 88c-28 41-44 87-54 137c-10 52-13 108 18 145c16 18 40 31 65 35c26 3 53-3 76-13c46-21 81-56 103-103",789,872,[2698,-230,140,3,2730,-231,146,6,2760,-240,147,8,2791,-251,149,11,2824,-264,167,14,2862,-282,193,17,2901,-311,262,21,2921,-371,270,26,2900,-420,188,31,2867,-436,148,34,2834,-437,144,37,2804,-431,145,39,2774,-416,158,42,2742,-390,192,45,2710,-352,248,49,2678,-291,328,55,2657,-207,378,62,2652,-115,420,69,2703,-41,338,77,2767,-35,239,82,2813,-44,184,86,2846,-60,157,89,2869,-79,141,91,2887,-100,145,94]],["M3021 -306c13-22 26-47 44-66c19-18 42-30 71-35c7-2 15-3 22-2c5 0 10 2 13 5c7 6 7 17 7 29c-1 27-5 54-11 81c-12 51-31 99-45 151c-15 51-25 105-78 128",898,951,[3052,-357,149,12,3071,-378,147,16,3095,-393,148,20,3125,-405,178,25,3179,-395,300,35,3172,-318,330,46,3152,-236,358,59,3122,-148,384,72,3100,-70,310,85,3064,-29,146,93]],["M3158 -252c29 11 50-9 67-31c17-23 29-49 47-70c18-21 42-38 70-46c26-7 55-7 55 25",967,1000,[3242,-312,142,34,3268,-346,146,46,3297,-376,140,58,3337,-396,161,71,3394,-363,303,100]]]}];
  var W = 3473, ASC = 717, LEAD = 920, FOOT = 18, H = ASC + LEAD * (WORDS.length - 1) + FOOT, SCALE = 1.0;
  // The colours the strokes are written in, taken from the flower plates that stand beside the title and kept as
  // quiet as they are there: poppy, cornflower, cowslip, foxglove, red clover, leaf, the cranesbill's red leaves, bluebell.
  var INK = ['#AE4338', '#454F7E', '#C08A3E', '#7E4560', '#A8728A', '#7F8B58', '#BD6750', '#5E5584'];
  var LEAN = 1, FILL = 1, BED = 0 > 0, YOUNG = '#A6BEA0';
  // A dot drops in, and sits back as the green reaches it, by growing about its own middle. Told as a change of size
  // (transform), the browser lifts every dot onto a sheet of its own for as long as the motion is pending: 300 sheets,
  // and most of the cost of the first visit. Told as a change of the circle's radius it is the same motion, drawn in
  // place. Browsers that cannot style a radius keep the first way.
  var GROW = 1 && (function () { try { return !!window.CSS && CSS.supports('r', '1px'); } catch (e) { return false; } })();
  var THREAD = 0 > 0, PALE = 1;                                               // the print while the pen writes, as a share of its strength at rest
  var WRITE = 1250, LAG = 320, HOLD = 240, WASH = 1150, SOFT = 42;   // the first visit, in ms; SOFT: how wide the edge of the wash is, % of the title
  var TILT = 100 * Math.PI / 180;                                    // the wash leans with the italic
  var REACH = 380, MORE = 0.22;                                      // the pointer: how far it swells dots (title units), and by how much
  var NS = 'http://www.w3.org/2000/svg', NOWHERE = { left: 0, top: 0, width: 1, height: 1 };
  var STYLE = ':host{display:block;position:relative;line-height:0}' +
    '.t{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;line-height:1}' +
    '.box{position:relative;margin:0 auto;width:' + (W * SCALE / 1000).toFixed(3) + 'em;height:' + (H * SCALE / 1000).toFixed(3) + 'em}' +
    'svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;overflow:visible}' +
    'path{fill:none;stroke-linecap:round;stroke-linejoin:round}' +
    '.bed{opacity:0}.bed path{fill:currentColor;fill-rule:evenodd;stroke:none}' +
    '.th{stroke:currentColor;stroke-width:11;opacity:0}' +
    // a dot's colour: its stroke's colour by the share --a, the rest the heading's green
    // (--a from 1 to 0: the colour first thins to a pale leaf tint, as a wash of paint does, then deepens into the heading's green)
    'circle{fill:currentColor;fill:color-mix(in oklab,color-mix(in oklab,var(--c) calc(clamp(0,var(--a,0)*2 - 1,1)*100%),#A6BEA0) calc(min(1,var(--a,0)*2)*100%),currentColor);transform-box:fill-box;transform-origin:center;transition:transform .5s cubic-bezier(.2,.8,.2,1)}' +
    '.ink{visibility:hidden;pointer-events:none}.ink.on{visibility:visible}' +
    '.ink path{stroke:var(--c);stroke-width:17}' +
    // the first visit: the print of the letters comes up, the pen writes, dots drop behind it
    '.go .ground{animation:bed .6s ease backwards}' +
    '.go .th{opacity:0}.go.wash .th{opacity:0;transition:opacity .5s ease .15s}' +
    '.go .ink path{stroke-dasharray:1 2;stroke-dashoffset:1;animation:write var(--t) cubic-bezier(.4,.05,.35,1) var(--s) forwards}' +
    '.go circle{--a:1;animation:seed .44s cubic-bezier(.3,1.5,.5,1) var(--d) backwards}' +
    // as the green arrives each dot rises a little and sits back
    '.go.wash circle{animation:settle .75s cubic-bezier(.3,.6,.3,1) var(--x) backwards}' +
    '@keyframes bed{from{opacity:0}}@keyframes write{to{stroke-dashoffset:0}}' +
    (GROW ? '@keyframes seed{from{r:0}}@keyframes settle{35%{r:calc(var(--r)*1.22px)}}' : '@keyframes seed{from{transform:scale(0)}}@keyframes settle{35%{transform:scale(1.22)}}');

  function make(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  // where a point of the title lies along the wash, 0 at the side it comes from and 100 where it leaves
  var SPAN = Math.abs(W * Math.sin(TILT)) + Math.abs(H * Math.cos(TILT));
  function along(x, y) { return 100 * (((x - W / 2) * Math.sin(TILT) - (y - H / 2) * Math.cos(TILT)) / SPAN + 0.5); }

  function draw(host) {
    var root = host.attachShadow({ mode: 'open' });
    var style = document.createElement('style'); style.textContent = STYLE; root.appendChild(style);
    var text = document.createElement('span'); text.className = 't'; text.appendChild(document.createElement('slot')); root.appendChild(text);
    var box = document.createElement('div'); box.className = 'box'; root.appendChild(box);
    var view = { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' };
    // three pictures, one over the other: the print of the letters; the thread and the dots; the coloured pen lines
    var ground = BED || !LEAN ? make('svg', view, box) : null, base = make('svg', view, box), ink = make('svg', view, box);
    if (ground) ground.setAttribute('class', 'ground'); ink.setAttribute('class', 'ink');
    var dots = [], end = 0;
    WORDS.forEach(function (word, line) {
      var ox = (W - word.w) / 2, oy = ASC + line * LEAD, move = 'translate(' + ox + ' ' + oy + ')';
      if (ground) { var bed = make('g', { transform: move, 'class': 'bed' }, ground); word.b.forEach(function (d) { make('path', { d: d }, bed); }); }
      var green = make('g', { transform: move }, base), colour = make('g', { transform: move }, ink);
      word.s.forEach(function (s, k) {
        var c = INK[(k + line * 3) % INK.length], g = make('g', {}, green);
        g.style.setProperty('--c', c);
        var start = line * LAG + s[1] / 1000 * WRITE, took = (s[2] - s[1]) / 1000 * WRITE;
        if (THREAD) make('path', { d: s[0], 'class': 'th' }, g);
        var pen = make('path', { d: s[0], pathLength: 1 }, colour);
        pen.style.setProperty('--c', c); pen.style.setProperty('--s', Math.round(start) + 'ms'); pen.style.setProperty('--t', Math.round(took) + 'ms');
        for (var d = s[3], i = 0; i < d.length; i += 4) {
          var e = make('circle', { cx: d[i], cy: d[i + 1], r: d[i + 2] / 10 }, g), x = ox + d[i], y = oy + d[i + 1], u = along(x, y);
          if (GROW) e.style.setProperty('--r', d[i + 2] / 10);
          var drop = start + d[i + 3] / 100 * took + 40;
          e.style.setProperty('--d', Math.round(drop) + 'ms');
          // the dot rises as the middle of the wash's edge reaches it
          e.style.setProperty('--x', Math.max(0, Math.round((u + SOFT * 0.5) / (100 + SOFT) * WASH - 140)) + 'ms');
          dots.push({ e: e, x: x, y: y, u: u, k: 1, a: -1, c: c });
          if (drop > end) end = drop;
        }
      });
    });
    return { box: box, ground: ground, base: base, ink: ink, dots: dots, written: end + 440 };
  }

  // A dot's colour at the share a of its stroke's colour: the very mix the stylesheet above makes from --c and --a,
  // written out with its numbers, so the browser has nothing to look up when a dot changes. Each is made once and kept.
  var TINTS = {};
  function tint(c, a) {
    var k = c + a, t = TINTS[k];
    if (!t) t = TINTS[k] = 'color-mix(in oklab,color-mix(in oklab,' + c + ' ' + Math.min(1, Math.max(0, a * 2 - 1)) * 100 + '%,' + YOUNG + ') ' + Math.min(1, a * 2) * 100 + '%,currentColor)';
    return t;
  }

  var can = function (q) { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
  var masks = (function () { try { return !!window.CSS && (window.CSS.supports('mask-image', 'linear-gradient(#000,#000)') || window.CSS.supports('-webkit-mask-image', 'linear-gradient(#000,#000)')); } catch (e) { return false; } })();

  customElements.define('sown-title', class extends HTMLElement {
    static get observedAttributes() { return ['sow']; }
    connectedCallback() {
      if (!this.shadowRoot) this.made = draw(this);
      if (this.live || !masks || can('(prefers-reduced-motion: reduce)')) return;
      var host = this, made = this.made, ink = made.ink, frame = 0;
      var low = 'rgba(0,0,0,' + PALE + ')', print = function (m) { if (!made.ground) return; made.ground.style.webkitMaskImage = m; made.ground.style.maskImage = m; };
      var mask = null;                                             // the pen lines' mask as last set
      var at = null, awake = false, tinted = false;
      var spots = [{ x: 0, y: 0, r: 0, f: 0.34, s: 1 }, { x: 0, y: 0, r: 0, f: 0.15, s: 0.82 }, { x: 0, y: 0, r: 0, f: 0.075, s: 0.62 }];
      var rings = [], entrance = null, fine = can('(hover: hover) and (pointer: fine)');
      var paint = function (now) {
        frame = 0;
        // Where the title is on the page matters only to the pointer and to a tap, and for holding the first visit back
        // until the title can be seen. Asking makes the browser bring every style up to date on the spot, so ask only then.
        var asks = !LEAN || !!at || rings.length > 0 || spots[0].r > 0.6 || spots[1].r > 0.6 || spots[2].r > 0.6 || (!!entrance && entrance.t0 == null);
        var box = asks ? made.base.getBoundingClientRect() : NOWHERE;
        if (!box.width) { if (entrance || at) frame = requestAnimationFrame(paint); return; }
        // Everything below is worked out twice from the same numbers: as a mask for the coloured pen lines, and as a
        // share of colour for each dot.
        var px = box.width / W, layers = [], fields = [], busy = false, all = false, edge = null;
        // the first visit: all colour while the pen writes, then the green comes in from the left
        if (entrance) {
          if (entrance.t0 == null) entrance.t0 = now;
          var t = now - entrance.t0;
          if (t < entrance.wash) { all = true; busy = true; }
          else {
            if (!entrance.washing) { entrance.washing = true; made.box.classList.add('wash'); }
            var p = (t - entrance.wash) / WASH;
            if (p < 1) {
              edge = p * (100 + SOFT); layers.push('linear-gradient(' + TILT.toFixed(4) + 'rad,transparent ' + (edge - SOFT).toFixed(1) + '%,#000 ' + edge.toFixed(1) + '%)'); busy = true;
              // behind the edge the print of the letters fills in
              print('linear-gradient(' + TILT.toFixed(4) + 'rad,#000 ' + (edge - SOFT).toFixed(1) + '%,' + low + ' ' + edge.toFixed(1) + '%)');
            }
            else if (t < entrance.wash + WASH + 1000) { if (!entrance.full) { entrance.full = true; print(''); } busy = true; }      // let the last dots sit back
            else { made.box.classList.remove('go'); made.box.classList.remove('wash'); print(''); entrance = null; }
          }
        }
        // the pointer: one patch of colour under it and two that follow more slowly
        var near = false, R0 = 0.64 * 1000 * px, cx = 0, cy = 0;
        if (at) { cx = at.x - box.left; cy = at.y - box.top; var far = 0.5 * 1000 * px; near = cx > -far && cy > -far && cx < box.width + far && cy < box.height + far; }
        for (var i = 0; i < spots.length; i++) {
          var s = spots[i], want = near ? R0 * s.s : 0;
          if (near) { if (!s.seen) { s.x = cx; s.y = cy; s.seen = true; } s.x += (cx - s.x) * s.f; s.y += (cy - s.y) * s.f; } else if (s.r < 0.6) s.seen = false;
          s.r += (want - s.r) * (near ? 0.16 : 0.07 + 0.04 * i);
          if (s.r > 0.6) {
            layers.push('radial-gradient(circle ' + s.r.toFixed(1) + 'px at ' + s.x.toFixed(1) + 'px ' + s.y.toFixed(1) + 'px,#000 0,#000 32%,transparent 100%)');
            fields.push({ x: s.x / px, y: s.y / px, r: s.r / px, in0: 0, in1: 0, out0: 0.32, a: 1 }); busy = true;
          } else if (near) busy = true;
        }
        // a tap: a ring of colour that widens and thins
        for (var j = rings.length - 1; j >= 0; j--) {
          var g = rings[j]; if (g.t == null) g.t = now;
          var q = (now - g.t) / 1300;
          if (q >= 1) { rings.splice(j, 1); continue; }
          var e = 1 - Math.pow(1 - q, 1.9), rad = e * g.far + 6, wide = (0.5 + 0.7 * e) * 1000 * px, a = 1 - q * q * q;
          var s1 = Math.max(0, 1 - wide / rad), s2 = Math.max(0, 1 - 0.45 * wide / rad);
          layers.push('radial-gradient(circle ' + rad.toFixed(1) + 'px at ' + g.x.toFixed(1) + 'px ' + g.y.toFixed(1) + 'px,transparent ' + (s1 * 100).toFixed(1) + '%,rgba(0,0,0,' + a.toFixed(3) + ') ' + (s2 * 100).toFixed(1) + '%,transparent 100%)');
          fields.push({ x: g.x / px, y: g.y / px, r: rad / px, in0: s1, in1: s2, out0: s2, a: a }); busy = true;
        }
        // the pen lines
        var show = all || layers.length > 0;
        if (show) { var m = all ? 'none' : layers.join(','); if (!LEAN || m !== mask) { mask = m; ink.style.webkitMaskImage = m; ink.style.maskImage = m; } }
        if (show !== ink.classList.contains('on')) ink.classList.toggle('on', show);
        // the dots: colour and size
        var writing = !!entrance && !entrance.washing, paintDots = edge != null || fields.length > 0 || tinted, ux = cx / px, uy = cy / px, swell = fine && !entrance && near;
        if (paintDots || swell || awake) {
          tinted = false;
          for (var n = 0; n < made.dots.length; n++) {
            var o = made.dots[n], share = 0;
            if (edge != null) { share = (o.u - (edge - SOFT)) / SOFT; share = share < 0 ? 0 : share > 1 ? 1 : share; }
            for (var v = 0; v < fields.length; v++) {
              var fd = fields[v], dx = o.x - fd.x, dy = o.y - fd.y, d = Math.sqrt(dx * dx + dy * dy) / fd.r, part = 0;
              if (d < 1) part = d >= fd.out0 ? (1 - d) / (1 - fd.out0) : d >= fd.in1 ? 1 : d > fd.in0 ? (d - fd.in0) / (fd.in1 - fd.in0) : 0;
              share = 1 - (1 - share) * (1 - part * fd.a);
            }
            // while the pen writes, the styles hold every dot at full colour (-1: leave it to them); from the wash on, the share is set here
            share = writing ? -1 : Math.round(share * 50) / 50;
            if (share !== o.a) { o.a = share; var plain = share < 0 || (share === 0 && !entrance);
              if (FILL) o.e.style.fill = plain ? '' : tint(o.c, share); else if (plain) o.e.style.removeProperty('--a'); else o.e.style.setProperty('--a', share); }
            if (share > 0) tinted = true;
            var k = 1;
            if (swell) { var sx = o.x - ux, sy = o.y - uy, dist = Math.sqrt(sx * sx + sy * sy); if (dist < REACH) k = Math.round((1 + MORE * Math.pow(1 - dist / REACH, 2)) * 100) / 100; }
            if (k !== o.k) { o.k = k; o.e.style.transform = k === 1 ? '' : 'scale(' + k + ')'; }
          }
          awake = swell;
        }
        if (busy) frame = requestAnimationFrame(paint);
      };
      var wake = function () { if (!frame) frame = requestAnimationFrame(paint); };
      this.begin = function () {
        if (entrance || !host.hasAttribute('sow') || host.sown) return;
        host.sown = true;
        made.box.classList.add('go'); mask = ink.style.webkitMaskImage = ink.style.maskImage = 'none'; ink.classList.add('on');
        print('linear-gradient(' + low + ',' + low + ')');
        entrance = { t0: null, wash: made.written + HOLD };
        wake();
      };
      this.stir = function (e) { if (e.pointerType === 'touch') return; at = { x: e.clientX, y: e.clientY }; wake(); };
      this.calm = function () { at = null; wake(); };
      this.tap = function (e) {
        if (entrance) return;
        var box = made.base.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
        var fx = Math.max(x, box.width - x), fy = Math.max(y, box.height - y);
        rings.push({ x: x, y: y, t: null, far: Math.sqrt(fx * fx + fy * fy) * 1.25 });
        if (rings.length > 3) rings.shift();
        wake();
      };
      this.live = true;
      if (fine) { window.addEventListener('pointermove', this.stir, { passive: true }); document.documentElement.addEventListener('pointerleave', this.calm); }
      this.addEventListener('pointerdown', this.tap);
      // taken off the page: leave the title as it is at rest, whatever it was in the middle of
      this.stop = function () {
        cancelAnimationFrame(frame); frame = 0; at = null; rings.length = 0; awake = tinted = false;
        if (entrance) { entrance = null; made.box.classList.remove('go'); made.box.classList.remove('wash'); print(''); }
        ink.classList.remove('on');
        for (var i = 0; i < spots.length; i++) { spots[i].r = 0; spots[i].seen = false; }
        for (var n = 0; n < made.dots.length; n++) { var o = made.dots[n]; if (FILL) o.e.style.fill = ''; else o.e.style.removeProperty('--a'); o.e.style.transform = ''; o.a = -1; o.k = 1; }
      };
      this.begin();
    }
    attributeChangedCallback() { if (this.begin && this.isConnected) this.begin(); }
    disconnectedCallback() {
      if (!this.live) return;
      window.removeEventListener('pointermove', this.stir); document.documentElement.removeEventListener('pointerleave', this.calm);
      this.removeEventListener('pointerdown', this.tap);
      this.stop(); this.live = false;
    }
  });
})();
