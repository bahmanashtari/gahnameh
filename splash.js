// Splash cards for occasions: one card per occasion of the day, from all three calendars.
// Test build (dev): only the occasions of Azar 1405 have cards, and they open when a day is tapped.
// Keys are the occasion texts exactly as in events.js. Art is inline SVG drawn here (no outside images).
window.GAH_SPLASH = (function(){
  var fire = '<svg viewBox="0 0 400 300" aria-hidden="true"><defs>'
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

  var azarbaijan = '<svg viewBox="0 0 400 300" aria-hidden="true"><defs>'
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

  var mother = '<svg viewBox="0 0 400 300" aria-hidden="true"><defs>'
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

  var khorram = '<svg viewBox="0 0 400 300" aria-hidden="true"><defs>'
    + '<linearGradient id="sk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4a7a"/><stop offset=".6" stop-color="#f1a66a"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>'
    + '<radialGradient id="sk-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d6"/><stop offset=".6" stop-color="#ffd36b"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="sk-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e0ee"/></linearGradient></defs>'
    + '<rect width="400" height="300" fill="url(#sk-sky)"/><circle cx="200" cy="200" r="90" fill="url(#sk-sun)"/><circle cx="200" cy="200" r="38" fill="#fff1c2"/>'
    + '<g stroke="#ffe6a3" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M200 120v-22M150 136l-12-18M250 136l12-18M118 170l-20-10M282 170l20-10"/></g>'
    + '<path d="M0 214c60-20 120-10 200 6s140 14 200-6v86H0z" fill="url(#sk-snow)"/>'
    + '<path d="M0 250c80-14 160-6 220 4s120 6 180-4v50H0z" fill="#c4d1e3"/>'
    + '<rect x="120" y="262" width="160" height="10" rx="5" fill="#fff"/><rect x="128" y="272" width="6" height="20" fill="#b9c4d4"/><rect x="266" y="272" width="6" height="20" fill="#b9c4d4"/></svg>';

  var chelleh = '<svg viewBox="0 0 400 300" aria-hidden="true"><defs>'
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

  return {
    'جشن آذرگان': {art: fire, title: 'جشن آذرگان',
      text: 'آذرگان جشن آتش است. روز آذر از ماه آذر، که نام روز و ماه در آن یکی می‌شود، زرتشتیان آتشکده‌ها را آذین می‌کنند و آتش را نماد روشنایی، پاکی و گرمای زندگی می‌دانند. در گذشته در این روز آتش‌های بزرگ می‌افروختند تا با گرمای آن به پیشواز سرمای زمستان بروند.'},
    'روز نجات آذربایجان': {art: azarbaijan, title: 'روز نجات آذربایجان',
      text: 'در ۲۱ آذر ۱۳۲۵ (۲۵۰۵ شاهنشاهی) ارتش ایران به تبریز بازگشت و فرمانروایی فرقهٔ دموکرات را، که با پشتیبانی شوروی آذربایجان را از ایران جدا کرده بود، به پایان رساند. این روز در دوران پهلوی نماد یکپارچگی ایران بود و هر سال گرامی داشته می‌شد.'},
    'روز مادر، سالگرد بنیاد بنگاه حمایت مادران و نوزادان': {art: mother, title: 'روز مادر',
      text: '۲۵ آذر سالگرد بنیاد «بنگاه حمایت مادران و نوزادان» است که در سال ۱۳۱۹ به فرمان رضاشاه بزرگ ساخته شد. در سال ۱۳۳۹ هیئت‌مدیرهٔ این بنگاه، با پشتیبانی شهبانو فرح پهلوی، این روز را روز مادر نامید و تا پایان دوران پهلوی هر سال در سراسر ایران جشن گرفته می‌شد.'},
    'جشن دیگان (خرم‌روز)': {art: khorram, title: 'خرم‌روز، نخستین جشن دیگان',
      text: 'نخستین روز دی‌ماه زرتشتی خرم‌روز است. «دی» به معنی آفریدگار است و چهار روز این ماه به نام او جشن گرفته می‌شود. ابوریحان بیرونی نوشته است که در این روز پادشاه جامهٔ سپید می‌پوشید، از تخت پایین می‌آمد و با کشاورزان و مردم بر یک سفره می‌نشست.'},
    'شب چله': {art: chelleh, title: 'شب چله',
      text: 'شب چله درازترین شب سال است. از فردای آن روزها بلند می‌شوند و ایرانیان آن را پیروزی روشنایی بر تاریکی می‌دانند. خانواده‌ها تا دیرگاه کنار هم بیدار می‌مانند، انار و هندوانه و آجیل می‌خورند و شاهنامه و دیوان حافظ می‌خوانند.'}
  };
})();
