// Occasion cards (dev test): tapping an occasion in the day panel opens its card.
// Covers Azar and Dey 1405 in all three calendars. A key matches an occasion whose text starts with it.
// Art is inline SVG drawn here (no outside images).
window.GAH_CARDS = (function(){
  var D = function(id, body){ return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' + id + '</defs>' + body + '</svg>'; };
  var lg = function(id, a, b, x2, y2){ return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2||0) + '" y2="' + (y2===undefined?1:y2) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; };
  var fire = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
    + '<linearGradient id="sf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140d1f"/><stop offset="1" stop-color="#3b1d1a"/></linearGradient>'
    + '<radialGradient id="sf-glow" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="sf-f1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e2461b"/><stop offset="1" stop-color="#ffb02e"/></linearGradient>'
    + '<linearGradient id="sf-f2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb02e"/><stop offset="1" stop-color="#fff3b0"/></linearGradient>'
    + '<linearGradient id="sf-st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a7a66"/><stop offset=".5" stop-color="#c9b89c"/><stop offset="1" stop-color="#6e604f"/></linearGradient></defs>'
    + '<rect width="400" height="300" fill="url(#sf-sky)"/><circle cx="200" cy="150" r="150" fill="url(#sf-glow)"/>'
    + '<rect y="255" width="400" height="45" fill="#24140f"/>'
    + '<path d="M150 255h100l-8-20h-84z" fill="#5a4c3e"/><rect x="166" y="170" width="68" height="66" fill="url(#sf-st)"/>'
    + '<path d="M150 170h100l-10-16h-80z" fill="#d8c8aa"/><rect x="160" y="236" width="80" height="6" fill="#4a3e33"/>'
    + '<path d="M200 40c18 34 44 52 40 88-3 24-20 30-40 30s-38-8-40-32c-2-26 22-40 22-62 10 10 14 18 14 26 6-14 6-30 4-50z" fill="url(#sf-f1)"/>'
    + '<path d="M200 88c10 18 24 30 22 50-2 12-10 18-22 18s-21-6-22-18c-1-14 10-22 12-34 6 6 8 12 8 16 3-10 3-20 2-32z" fill="url(#sf-f2)"/>'
    + '<circle cx="128" cy="96" r="2" fill="#ffcf7a"/><circle cx="268" cy="70" r="1.6" fill="#ffcf7a"/><circle cx="292" cy="118" r="2.2" fill="#ffb347"/><circle cx="110" cy="140" r="1.4" fill="#ffb347"/></svg>';

  var azarbaijan = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
    + '<linearGradient id="sa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb2e5"/><stop offset="1" stop-color="#f4e3c3"/></linearGradient>'
    + '<linearGradient id="sa-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b7c9"/><stop offset="1" stop-color="#8794a8"/></linearGradient>'
    + '<linearGradient id="sa-m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7c66"/><stop offset="1" stop-color="#4b5a46"/></linearGradient></defs>'
    + '<rect width="400" height="300" fill="url(#sa-sky)"/><circle cx="86" cy="96" r="30" fill="#fff4d6"/>'
    + '<path d="M0 200l70-60 50 30 80-90 90 80 50-30 60 50v120H0z" fill="url(#sa-m1)"/>'
    + '<path d="M200 80L222 100L212 97L204 104L196 97L182 100Z" fill="#fff"/><path d="M340 130L356 143L348 141L340 146L333 140L323 140Z" fill="#fff"/>'
    + '<path d="M0 240l90-40 70 24 90-44 80 30 70-20v110H0z" fill="url(#sa-m2)"/>'
    + '<rect y="270" width="400" height="30" fill="#3c4a38"/>'
    + '<rect x="262" y="60" width="5" height="180" fill="#5b4a3a"/><circle cx="264.5" cy="58" r="5" fill="#d8b35a"/>'
    + '<path d="M267 66c30-6 56 6 86 0v20c-30 6-56-6-86 0z" fill="#239f40"/><path d="M267 86c30-6 56 6 86 0v20c-30 6-56-6-86 0z" fill="#fff"/><path d="M267 106c30-6 56 6 86 0v20c-30 6-56-6-86 0z" fill="#da0000"/></svg>';

  var mother = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
    + '<linearGradient id="sm-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde2e4"/><stop offset="1" stop-color="#f9c6cf"/></linearGradient>'
    + '<linearGradient id="sm-v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4c6b8a"/><stop offset=".5" stop-color="#7fa3c4"/><stop offset="1" stop-color="#3f5a75"/></linearGradient></defs>'
    + '<rect width="400" height="300" fill="url(#sm-bg)"/><circle cx="200" cy="140" r="110" fill="#fff" opacity=".45"/>'
    + '<path d="M200 230c-10-50-60-60-70-120M200 230c0-60 0-90 0-140M200 230c10-50 60-60 70-120M200 230c-30-40-80-30-100-70M200 230c30-40 80-30 100-70" stroke="#4f7a4a" stroke-width="4" fill="none"/>'
    + '<path d="M118 112c-10-24 4-44 12-46 4 10 8 12 12 4 8 6 14 26 0 44-8 8-20 6-24-2z" fill="#e5484d"/>'
    + '<path d="M188 86c-10-24 4-44 12-46 4 10 8 12 12 4 8 6 14 26 0 44-8 8-20 6-24-2z" fill="#f76b8a"/>'
    + '<path d="M258 112c-10-24 4-44 12-46 4 10 8 12 12 4 8 6 14 26 0 44-8 8-20 6-24-2z" fill="#e5484d"/>'
    + '<path d="M90 162c-10-22 4-40 11-42 4 9 7 11 11 4 7 6 12 24 0 40-7 7-18 5-22-2z" fill="#ffffff"/>'
    + '<path d="M290 162c-10-22 4-40 11-42 4 9 7 11 11 4 7 6 12 24 0 40-7 7-18 5-22-2z" fill="#ffffff"/>'
    + '<path d="M160 226h80l-12 60h-56z" fill="url(#sm-v)"/><rect x="154" y="220" width="92" height="12" rx="6" fill="#36506a"/>'
    + '<rect y="286" width="400" height="14" fill="#e9a8b5"/></svg>';

  var khorram = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
    + '<linearGradient id="sk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4a7a"/><stop offset=".6" stop-color="#f1a66a"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>'
    + '<radialGradient id="sk-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d6"/><stop offset=".6" stop-color="#ffd36b"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="sk-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e0ee"/></linearGradient></defs>'
    + '<rect width="400" height="300" fill="url(#sk-sky)"/><circle cx="200" cy="200" r="90" fill="url(#sk-sun)"/><circle cx="200" cy="200" r="38" fill="#fff1c2"/>'
    + '<g stroke="#ffe6a3" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M200 120v-22M150 136l-12-18M250 136l12-18M118 170l-20-10M282 170l20-10"/></g>'
    + '<path d="M0 214c60-20 120-10 200 6s140 14 200-6v86H0z" fill="url(#sk-snow)"/>'
    + '<path d="M0 250c80-14 160-6 220 4s120 6 180-4v50H0z" fill="#c4d1e3"/>'
    + '<rect x="120" y="262" width="160" height="10" rx="5" fill="#fff"/><rect x="128" y="272" width="6" height="20" fill="#b9c4d4"/><rect x="266" y="272" width="6" height="20" fill="#b9c4d4"/></svg>';

  var chelleh = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'
    + '<linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1330"/><stop offset="1" stop-color="#2a1640"/></linearGradient>'
    + '<radialGradient id="sc-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf6e" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf6e" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="sc-pom" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#e5484d"/><stop offset="1" stop-color="#8e1b22"/></radialGradient></defs>'
    + '<rect width="400" height="300" fill="url(#sc-sky)"/><circle cx="318" cy="62" r="26" fill="#f4ecd6"/><circle cx="310" cy="56" r="5" fill="#e2d8bd"/><circle cx="326" cy="70" r="3" fill="#e2d8bd"/>'
    + '<g fill="#fff"><circle cx="60" cy="40" r="1.6"/><circle cx="120" cy="80" r="1.2"/><circle cx="210" cy="34" r="1.5"/><circle cx="250" cy="96" r="1"/><circle cx="36" cy="120" r="1.2"/><circle cx="372" cy="130" r="1.4"/></g>'
    + '<rect y="214" width="400" height="86" fill="#7a1f2b"/><path d="M0 214h400v8H0z" fill="#d8b35a"/>'
    + '<circle cx="306" cy="176" r="70" fill="url(#sc-glow)"/><rect x="296" y="150" width="20" height="62" rx="3" fill="#f4ecd6"/><path d="M306 120c8 10 10 18 6 24s-12 6-14 0c-2-8 4-14 8-24z" fill="#ffcf6e"/>'
    + '<path d="M40 230a64 64 0 0 1 128 0z" fill="#3f8a3a"/><path d="M48 230a56 56 0 0 1 112 0z" fill="#f2f0d8"/><path d="M54 230a50 50 0 0 1 100 0z" fill="#e5484d"/>'
    + '<g fill="#1b1b1b"><ellipse cx="80" cy="212" rx="2.2" ry="3.4"/><ellipse cx="104" cy="200" rx="2.2" ry="3.4"/><ellipse cx="128" cy="212" rx="2.2" ry="3.4"/><ellipse cx="94" cy="222" rx="2.2" ry="3.4"/><ellipse cx="116" cy="224" rx="2.2" ry="3.4"/></g>'
    + '<circle cx="222" cy="200" r="34" fill="url(#sc-pom)"/><path d="M212 166l4-10 6 8 6-8 4 10z" fill="#8e1b22"/>'
    + '<path d="M250 232a26 26 0 0 1 52 0z" fill="#f6d6c8"/><g fill="#c9182b"><circle cx="262" cy="224" r="4"/><circle cx="272" cy="216" r="4"/><circle cx="282" cy="224" r="4"/><circle cx="292" cy="226" r="3.6"/><circle cx="270" cy="228" r="3.6"/><circle cx="280" cy="212" r="3.6"/></g></svg>';

  var cypress = D(lg('cy-sky','#b9d3ee','#eef3f8')+lg('cy-t','#2f5d46','#1d3d2e',1,0),
    '<rect width="400" height="300" fill="url(#cy-sky)"/><circle cx="300" cy="80" r="34" fill="#fff6dc"/>'
    + '<path d="M0 210c70-30 140-30 210-10s130 20 190 0v100H0z" fill="#fff"/><path d="M0 250c90-16 170-10 240 0s110 6 160-4v54H0z" fill="#e3ebf4"/>'
    + '<path d="M150 230c-22-40-22-110 0-170 22 60 22 130 0 170z" fill="url(#cy-t)"/><path d="M150 70c6 10 10 24 10 40-6-8-14-10-20-6 2-14 6-26 10-34z" fill="#fff" opacity=".85"/>'
    + '<path d="M96 240c-14-26-14-70 0-110 14 40 14 84 0 110z" fill="url(#cy-t)"/><path d="M210 242c-14-26-14-70 0-110 14 40 14 84 0 110z" fill="url(#cy-t)"/>'
    + '<rect x="147" y="228" width="6" height="14" fill="#5a4636"/><rect x="93" y="238" width="6" height="10" fill="#5a4636"/><rect x="207" y="240" width="6" height="10" fill="#5a4636"/>');

  var temple = D(lg('tp-sky','#1c1530','#3a2340')+lg('tp-w','#d9c7a5','#a8916c')+'<radialGradient id="tp-g" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".7"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>',
    '<rect width="400" height="300" fill="url(#tp-sky)"/><g fill="#fff" opacity=".7"><circle cx="40" cy="40" r="1.4"/><circle cx="350" cy="60" r="1.2"/><circle cx="90" cy="90" r="1"/><circle cx="320" cy="120" r="1.4"/></g>'
    + '<path d="M90 300V130q110-90 220 0v170z" fill="url(#tp-w)"/><path d="M140 300V160q60-58 120 0v140z" fill="#1a1222"/>'
    + '<circle cx="200" cy="230" r="70" fill="url(#tp-g)"/><path d="M176 300h48l-6-40h-36z" fill="#8a7458"/><path d="M200 196c10 14 16 24 12 36-2 8-8 12-12 12s-10-4-12-12c-3-12 4-20 12-36z" fill="#ffb02e"/><path d="M200 216c5 8 8 12 6 18-1 4-3 6-6 6s-5-2-6-6c-1-6 2-10 6-18z" fill="#fff1b0"/>'
    + '<path d="M80 300h240v-8H80z" fill="#6e5b45"/>');

  var sistan = D(lg('si-sky','#f6b26b','#fde6c4')+lg('si-d1','#d9a45b','#b98242')+lg('si-d2','#c98d48','#9e6b33'),
    '<rect width="400" height="300" fill="url(#si-sky)"/><circle cx="110" cy="150" r="40" fill="#fff2d0"/>'
    + '<path d="M0 220c60-30 120-36 200-10s140 20 200-6v96H0z" fill="url(#si-d1)"/><path d="M0 256c80-20 150-14 230 0s120 6 170-8v52H0z" fill="url(#si-d2)"/>'
    + '<rect x="262" y="70" width="5" height="190" fill="#4a3426"/><circle cx="264.5" cy="68" r="6" fill="#d8b35a"/>'
    + '<path d="M267 80h70l-14 26 14 26h-70z" fill="#7a1f2b"/><path d="M290 96l6 10 12 0-10 7 4 12-12-7-10 7 4-12-10-7 12 0z" fill="#d8b35a"/>'
    + '<path d="M150 262l30-60 4 2-26 60z" fill="#cfd6de"/><rect x="170" y="196" width="22" height="5" rx="2" transform="rotate(-25 181 198)" fill="#7a5a3a"/>');

  var sofreh = D(lg('sf2-bg','#f5ead6','#ead8b8'),
    '<rect width="400" height="300" fill="url(#sf2-bg)"/><path d="M30 170h340l20 110H10z" fill="#f8f4ea"/><path d="M30 170h340l3 14H27z" fill="#c9a24a"/>'
    + '<ellipse cx="200" cy="200" rx="62" ry="18" fill="#c08a4a"/><ellipse cx="200" cy="196" rx="58" ry="14" fill="#e2b46b"/><path d="M160 194q40-14 80 0" stroke="#a66f33" stroke-width="3" fill="none"/>'
    + '<ellipse cx="96" cy="230" rx="38" ry="12" fill="#2f6aa1"/><ellipse cx="96" cy="226" rx="34" ry="9" fill="#e9dbbf"/>'
    + '<ellipse cx="304" cy="230" rx="38" ry="12" fill="#2f6aa1"/><ellipse cx="304" cy="226" rx="34" ry="9" fill="#7a5233"/><g fill="#d8a24a"><circle cx="292" cy="224" r="3"/><circle cx="304" cy="222" r="3"/><circle cx="316" cy="225" r="3"/></g>'
    + '<circle cx="150" cy="252" r="14" fill="#e5484d"/><circle cx="252" cy="254" r="12" fill="#f0a33a"/><circle cx="200" cy="262" r="11" fill="#7fb04a"/>'
    + '<rect x="190" y="110" width="20" height="50" rx="3" fill="#fff"/><path d="M200 86c8 10 10 18 6 24s-12 6-14 0c-2-8 4-14 8-24z" fill="#ffb02e"/>');

  var yush = D(lg('yu-sky','#cfe0d8','#f1f4ee')+lg('yu-h1','#7fa38a','#5e8670')+lg('yu-h2','#4e765f','#355a46'),
    '<rect width="400" height="300" fill="url(#yu-sky)"/><path d="M0 170c60-40 120-50 180-20s140 10 220-30v180H0z" fill="url(#yu-h1)"/>'
    + '<path d="M0 220c80-36 160-30 240-6s110 14 160-6v92H0z" fill="url(#yu-h2)"/><rect y="150" width="400" height="20" fill="#fff" opacity=".35"/>'
    + '<path d="M60 236l20-34 20 34z" fill="#2c4a3a"/><path d="M84 244l16-28 16 28z" fill="#2c4a3a"/><path d="M330 226l18-30 18 30z" fill="#2c4a3a"/>'
    + '<path d="M150 270c60-80 120-110 190-150-50 50-90 100-130 160z" fill="#f4ecd6"/><path d="M180 266c40-50 90-90 150-136" stroke="#c9b48a" stroke-width="2" fill="none"/>');

  var takhti = D(lg('tk-bg','#1d2a3a','#0f1722')+lg('tk-m','#ffe08a','#c9962e',1,1)+lg('tk-c','#a8743f','#6e4826',1,0),
    '<rect width="400" height="300" fill="url(#tk-bg)"/><circle cx="200" cy="140" r="120" fill="#fff" opacity=".04"/>'
    + '<path d="M180 30h40l-8 80h-24z" fill="#239f40"/><path d="M190 30h20l-4 80h-12z" fill="#fff"/>'
    + '<circle cx="200" cy="150" r="48" fill="url(#tk-m)"/><circle cx="200" cy="150" r="36" fill="none" stroke="#a87a22" stroke-width="3"/><path d="M200 128l7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2z" fill="#a87a22"/>'
    + '<path d="M70 270c-6-60 0-110 14-150 8-6 20-6 28 0 14 40 20 90 14 150z" fill="url(#tk-c)"/><rect x="88" y="96" width="20" height="28" rx="6" fill="#6e4826"/>'
    + '<path d="M274 270c-6-60 0-110 14-150 8-6 20-6 28 0 14 40 20 90 14 150z" fill="url(#tk-c)"/><rect x="292" y="96" width="20" height="28" rx="6" fill="#6e4826"/>'
    + '<rect y="270" width="400" height="30" fill="#2a1d14"/>');

  var birds = D(lg('bd-sky','#ffd7a8','#a9d0f0'),
    '<rect width="400" height="300" fill="url(#bd-sky)"/><circle cx="200" cy="300" r="120" fill="#fff4d6" opacity=".8"/><circle cx="200" cy="300" r="70" fill="#ffe2a6"/>'
    + '<g fill="#fff">'
    + '<path d="M120 150q20-22 40 0q-20-10-40 0z"/><path d="M180 110q24-26 48 0q-24-12-48 0z"/><path d="M250 150q18-20 36 0q-18-9-36 0z"/><path d="M90 90q14-16 28 0q-14-7-28 0z"/><path d="M300 80q16-18 32 0q-16-8-32 0z"/><path d="M220 60q12-14 24 0q-12-6-24 0z"/>'
    + '</g><path d="M0 270c80-20 160-24 240-10s120 10 160 0v40H0z" fill="#7aa36a"/>');

  var fin = D(lg('fn-sky','#9cc9ee','#e8f2fa')+lg('fn-w','#4fc3d9','#1f8fa8'),
    '<rect width="400" height="300" fill="url(#fn-sky)"/><rect y="170" width="400" height="130" fill="#d9c49a"/>'
    + '<path d="M150 170h100v-50l-10-20h-80l-10 20z" fill="#e7d6b0"/><path d="M170 170v-40q30-30 60 0v40z" fill="#3a6e8a"/><rect x="146" y="96" width="108" height="8" fill="#b89a66"/>'
    + '<path d="M170 300l20-130h20l20 130z" fill="url(#fn-w)"/><g fill="#fff" opacity=".7"><circle cx="200" cy="200" r="2"/><circle cx="198" cy="240" r="2.4"/><circle cx="202" cy="275" r="2.8"/></g>'
    + '<g fill="#2f5d46"><path d="M110 260c-10-30-10-80 0-120 10 40 10 90 0 120z"/><path d="M70 280c-12-36-12-96 0-140 12 44 12 104 0 140z"/><path d="M290 260c-10-30-10-80 0-120 10 40 10 90 0 120z"/><path d="M330 280c-12-36-12-96 0-140 12 44 12 104 0 140z"/></g>');

  var bahman = D(lg('bh-bg','#e9f1e4','#cfe0c6'),
    '<rect width="400" height="300" fill="url(#bh-bg)"/><path d="M0 230c90-20 180-20 260 0s100 10 140 0v70H0z" fill="#9cc08a"/>'
    + '<ellipse cx="170" cy="250" rx="80" ry="22" fill="#2f6aa1"/><ellipse cx="170" cy="244" rx="72" ry="14" fill="#f4ecd6"/><g fill="#7fb04a"><circle cx="150" cy="242" r="4"/><circle cx="170" cy="240" r="3"/><circle cx="190" cy="243" r="4"/></g>'
    + '<g transform="translate(300 160)"><path d="M0 70V0" stroke="#4f7a4a" stroke-width="4"/><g fill="#fff"><ellipse cx="0" cy="-16" rx="8" ry="16"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(72)"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(144)"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(216)"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(288)"/></g><circle r="6" fill="#f0c43a"/></g>'
    + '<g transform="translate(250 190) scale(.7)"><path d="M0 70V0" stroke="#4f7a4a" stroke-width="4"/><g fill="#fff"><ellipse cx="0" cy="-16" rx="8" ry="16"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(72)"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(144)"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(216)"/><ellipse cx="0" cy="-16" rx="8" ry="16" transform="rotate(288)"/></g><circle r="6" fill="#f0c43a"/></g>');

  var oak = D(lg('ok-sky','#fbd38d','#fff4dc')+lg('ok-t','#5b3d26','#3e2918',1,0),
    '<rect width="400" height="300" fill="url(#ok-sky)"/><circle cx="320" cy="90" r="40" fill="#fff8e3"/>'
    + '<path d="M0 250c100-20 200-20 300-6s70 6 100 0v56H0z" fill="#8fae6a"/>'
    + '<path d="M150 250c6-40 6-80 0-110h22c-6 30-6 70 0 110z" fill="url(#ok-t)"/><path d="M160 150c-20-10-40-30-44-50M166 140c20-16 30-36 30-56" stroke="#3e2918" stroke-width="8" fill="none" stroke-linecap="round"/>'
    + '<g fill="#4f7a3a"><circle cx="160" cy="90" r="56"/><circle cx="110" cy="110" r="40"/><circle cx="210" cy="106" r="42"/><circle cx="160" cy="60" r="36"/></g><g fill="#6a9a4c"><circle cx="140" cy="76" r="22"/><circle cx="196" cy="92" r="18"/></g>'
    + '<path d="M262 250v-30" stroke="#5b3d26" stroke-width="5"/><g fill="#6a9a4c"><circle cx="262" cy="212" r="16"/><circle cx="252" cy="222" r="10"/><circle cx="273" cy="222" r="10"/></g>');

  return {
    'جشن آذرگان': {art: fire, title: 'جشن آذرگان',
      text: 'آذرگان جشن آتش است. روز آذر از ماه آذر، که نام روز و ماه در آن یکی می‌شود، زرتشتیان آتشکده‌ها را آذین می‌کنند و آتش را نماد روشنایی، پاکی و گرمای زندگی می‌دانند. در گذشته در این روز آتش‌های بزرگ می‌افروختند تا با گرمای آن به پیشواز سرمای زمستان بروند.'},
    'روز نجات آذربایجان': {art: azarbaijan, title: 'روز نجات آذربایجان',
      text: 'در ۲۱ آذر ۱۳۲۵ (۲۵۰۵ شاهنشاهی) ارتش ایران به تبریز بازگشت و فرمانروایی فرقهٔ دموکرات را، که با پشتیبانی شوروی آذربایجان را از ایران جدا کرده بود، به پایان رساند. این روز در دوران پهلوی نماد یکپارچگی ایران بود و هر سال گرامی داشته می‌شد.'},
    'روز مادر، سالگرد بنیاد بنگاه حمایت مادران و نوزادان': {art: mother, title: 'روز مادر',
      text: '۲۵ آذر سالگرد بنیاد «بنگاه حمایت مادران و نوزادان» است که در سال ۱۳۱۹ به فرمان رضاشاه بزرگ ساخته شد. در سال ۱۳۳۹ هیئت‌مدیرهٔ این بنگاه، با پشتیبانی شهبانو فرح پهلوی، این روز را روز مادر نامید و تا پایان دوران پهلوی هر سال در سراسر ایران جشن گرفته می‌شد.'},
    'جشن دیگان (خرم‌روز)': {art: khorram, title: 'خرم‌روز، نخستین جشن دیگان',
      text: 'نخستین روز دی‌ماه زرتشتی خرم‌روز است. «دی» به معنی آفریدگار است و چهار روز این ماه به نام او جشن گرفته می‌شود. ابوریحان بیرونی نوشته است که در این روز پادشاه جامهٔ سپید می‌پوشید، از تخت پایین می‌آمد و با کشاورزان و مردم بر یک سفره می‌نشست.'},
    'جشن دیگان': {art: cypress, title: 'جشن دیگان',
      text: '«دی» به معنی آفریدگار است. در ماه دی زرتشتی، جز خرم‌روز، سه روز دیگر هم به نام دی است: دی‌بآذر (روز ۸)، دی‌بمهر (روز ۱۵) و دی‌بدین (روز ۲۳). در هر کدام از این روزها، که نام روز و ماه یکی می‌شود، جشن دیگان برگزار می‌شود و زرتشتیان به شادی و نیایش آفریدگار می‌پردازند.'},
    'درگذشت اشو زرتشت': {art: temple, title: 'درگذشت اشو زرتشت',
      text: 'بنا بر روایت زرتشتیان، اشو زرتشت در ۷۷ سالگی، در روز خور از ماه دی، در آتشکده‌ای در بلخ و هنگام نیایش به دست یک تورانی کشته شد. زرتشتیان در این روز به آتشکده می‌روند، گاتها، سروده‌های خود اشو زرتشت، را می‌خوانند و یاد او را گرامی می‌دارند. این روز روز سوگ است و جشن در آن برگزار نمی‌شود.'},
    'روز بزرگداشت یعقوب لیث صفاری': {art: sistan, title: 'یعقوب لیث صفاری',
      text: 'یعقوب لیث، رویگرزاده‌ای از سیستان، بنیادگذار دودمان صفاری بود و بخش بزرگی از ایران را زیر فرمان خود آورد. او را از نخستین فرمانروایانی می‌دانند که زبان فارسی را دوباره زبان دربار کرد. «تاریخ سیستان» آورده است که چون شاعران او را به زبانی بیگانه ستودند، گفت: «چیزی که من اندر نیابم چرا باید گفت؟» و از آن پس شعر فارسی در دربار او سروده شد.'},
    'گاهنبار چهره میدیاریم': {art: sofreh, title: 'گاهنبار میدیاریم',
      text: 'گاهنبارها شش جشن بزرگ سال زرتشتی‌اند و هر کدام پنج روز است. میدیاریم، گاهنبار میانهٔ زمستان، یادآور آفرینش جانوران است. در گاهنبار، زرتشتیان در خانه‌ها و آتشکده‌ها گرد هم می‌آیند، نیایش می‌کنند و خوراک و «لُرک» (آمیخته‌ای از خشکبار) را با هم و با نیازمندان بخش می‌کنند. همبستگی و دهش، جان این جشن است.'},
    'درگذشت نیما یوشیج': {art: yush, title: 'نیما یوشیج',
      text: 'علی اسفندیاری، که خود را نیما یوشیج نامید، در روستای یوش مازندران به دنیا آمد و «پدر شعر نو» ایران است. او با «افسانه» و «ققنوس» راهی تازه در شعر فارسی گشود: وزن را آزادتر کرد، قافیه را به خدمت معنا درآورد و طبیعت و زندگی روزمره را به شعر آورد. آرامگاه او در خانه‌اش در یوش است.'},
    'درگذشت غلامرضا تختی': {art: takhti, title: 'جهان‌پهلوان تختی',
      text: 'غلامرضا تختی، کشتی‌گیر نامدار ایران، در بازی‌های المپیک ۱۹۵۶ ملبورن مدال زر گرفت و دو بار هم قهرمان جهان شد. مردم او را «جهان‌پهلوان» نامیدند، نه تنها برای پیروزی‌هایش، بلکه برای جوانمردی و فروتنی‌اش. پس از زمین‌لرزهٔ بوئین‌زهرا در سال ۱۳۴۱، خودش در خیابان‌های تهران برای آسیب‌دیدگان یاری گرد آورد.'},
    'روز آزادی زنان': {art: birds, title: 'روز آزادی زنان',
      text: 'در ۱۷ دی ۱۳۱۴ (۲۴۹۴ شاهنشاهی) رضاشاه بزرگ همراه با همسر و دخترانش در جشن دانش‌آموختگی دانشسرای مقدماتی تهران شرکت کرد و از آن روز زنان ایران آزادانه و بی‌پوشش اجباری در زندگی اجتماعی حاضر شدند. یک سال بعد نخستین دختران به دانشگاه تهران راه یافتند و در دوران پهلوی این روز هر سال گرامی داشته می‌شد.'},
    'کشته شدن امیرکبیر': {art: fin, title: 'امیرکبیر',
      text: 'میرزا تقی‌خان فراهانی، امیرکبیر، صدراعظم ناصرالدین‌شاه، یکی از بزرگ‌ترین اصلاح‌گران تاریخ ایران است. او دارالفنون، نخستین مدرسهٔ نوین ایران، را بنیاد گذاشت، روزنامهٔ «وقایع اتفاقیه» را راه انداخت و آبله‌کوبی را همگانی ساخت. با بدگویی درباریان از کار برکنار شد و در ۲۰ دی ۱۲۳۰ در گرمابهٔ باغ فین کاشان کشته شد.'},
    'جشن بهمنگان': {art: bahman, title: 'جشن بهمنگان',
      text: 'روز وهمن از ماه بهمن، جشن بهمنگان است. وهمن یا «بهمن» به معنی اندیشهٔ نیک است و نگهبان جانوران سودمند شمرده می‌شود. در این روز گوشت نمی‌خورند، خوراکی به نام «بهمنجنه» با دانه‌ها و سبزی‌ها می‌پزند و، به گفتهٔ ابوریحان بیرونی، ریشهٔ گیاهی به نام «بهمن سپید» را با شیر پاک می‌خورند.'},
    'روز پدر زرتشتی': {art: oak, title: 'روز پدر زرتشتی',
      text: 'زرتشتیان روز بهمنگان، روز وهمن یا اندیشهٔ نیک، را روز پدر می‌دانند. پدر در خانواده نماد خرد، پشتیبانی و اندیشهٔ نیک است و در این روز فرزندان از پدران خود سپاسگزاری می‌کنند و با هم جشن می‌گیرند.'},
    'شب چله': {art: chelleh, title: 'شب چله',
      text: 'شب چله درازترین شب سال است. از فردای آن روزها بلند می‌شوند و ایرانیان آن را پیروزی روشنایی بر تاریکی می‌دانند. خانواده‌ها تا دیرگاه کنار هم بیدار می‌مانند، انار و هندوانه و آجیل می‌خورند و شاهنامه و دیوان حافظ می‌خوانند.'}
  };
})();
