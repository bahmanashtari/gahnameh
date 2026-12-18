# گاهنامه

**طراحی و ساخت: بهمن اشتری** (Designed & engineered by **Bahman Ashtari**)

گاهنامه یک تقویم ساده و مینیمال است که تاریخ امروز و ماه جاری را در گاه‌شماری‌های ایرانی نشان می‌دهد. روی هر گوشی و کامپیوتری در مرورگر باز می‌شود و می‌شود آن را مثل یک اپ روی صفحهٔ اصلی گذاشت.

**لینک اپ:** https://bahmanashtari.github.io/gahnameh/

## تقویم‌ها

- خورشیدی
- شاهنشاهی
- زرتشتی (دینی / باستانی)، با نام ایزد هر روز

## روش استفاده

1. لینک اپ را باز کن.
2. از نوار زیر لوگو یکی از سه تقویم را انتخاب کن.
3. ماه جاری نمایش داده می‌شود و امروز رنگی است. عدد کوچک زیر هر روز، روز میلادی است. در تقویم زرتشتی، به جای آن نام ایزد آن روز آمده است.
4. برای رفتن به ماه بعد یا قبل، از دکمه‌های ‹ و › استفاده کن، یا روی جدول انگشتت را به چپ و راست بکش. دکمهٔ «امروز» تو را به امروز برمی‌گرداند.
5. اگر روی یک روز بزنی، پایین صفحه همان تاریخ را در همهٔ تقویم‌ها و به میلادی نشان می‌دهد.

6. با دکمه‌ی گرد پالت کنار لوگو، «رنگ زمینه» از پایین صفحه باز می‌شود و می‌توانی حالت روشن، تیره یا خودکار (هماهنگ با تنظیم گوشی) و یکی از چهار رنگ اصلی (آبی، سبز، سرخ، بنفش) را انتخاب کنی.

اپ تقویم، حالت و رنگی را که انتخاب کرده‌ای به خاطر می‌سپارد.

## نصب به شکل اپ

### اندروید (Chrome)

1. لینک اپ را در Chrome باز کن.
2. منوی سه‌نقطهٔ بالای صفحه (⋮) را بزن.
3. **Install app** یا **Add to Home screen** را بزن و تأیید کن.

### آیفون و آیپد (Safari)

1. لینک اپ را در **Safari** باز کن.
2. دکمهٔ **Share** (مربع با فلش رو به بالا) را بزن.
3. پایین بیا و **Add to Home Screen** را بزن، بعد **Add**.

### کامپیوتر (Chrome یا Edge)

1. لینک اپ را باز کن.
2. در نوار آدرس، روی آیکون نصب (مانیتور با فلش رو به پایین) بزن، یا از منوی سه‌نقطه **Install گاهنامه** را بزن.
3. **Install** را بزن. اپ در پنجرهٔ جدا باز می‌شود و در منوی Start یا Launchpad هم دیده می‌شود.

بعد از اولین بار باز شدن، اپ بدون اینترنت هم کار می‌کند.

## حریم خصوصی و امنیت

- همهٔ محاسبه‌ها در خود مرورگر انجام می‌شود و هیچ داده‌ای جایی فرستاده نمی‌شود.
- اپ هیچ اسکریپت، فونت یا تصویری از سایت دیگری بارگذاری نمی‌کند. ردیاب، تبلیغ و حساب کاربری ندارد.
- یک سیاست امنیتی محتوا (CSP) سخت‌گیرانه هر بارگذاری از بیرون را مسدود می‌کند.
- تنها چیزهایی که روی دستگاه ذخیره می‌شوند، تقویم، حالت روشن یا تیره و رنگ انتخاب‌شده است.

## روند کار: آزمایش در dev، انتشار در main

- شاخهٔ **dev** جای آزمودن است. هر دگرگونی تازه نخست به dev می‌رود.
- شاخهٔ **main** همان چیزی است که همه در لینک اپ می‌بینند. تنها وقتی بهمن نسخهٔ dev را پسندید، dev در main ریخته می‌شود.

### دیدن نسخهٔ dev روی لپ‌تاپ

پوشه: `~/dev/gahnameh`

```sh
cd ~/dev/gahnameh
python3 tools/dev-server.py   # تازه‌ترین dev را از گیت‌هاب می‌گیرد و راه می‌اندازد؛ برای بستن Ctrl+C
```

سپس در Chrome این را باز کن: http://localhost:8123

- این ابزار هر بار که راه می‌افتد، خودش تازه‌ترین dev را می‌گیرد و به مرورگر می‌گوید هیچ چیز را در کش نگه ندارد. پس یک بازکردن ساده‌ی صفحه همیشه تازه‌ترین نسخه را نشان می‌دهد.
- اگر در پوشه چیزی را دستی دگرگون کرده باشی، به‌روز نمی‌کند و پیام می‌دهد.

### بردن dev به main (پس از پسند بهمن)

```sh
git checkout main && git pull
git merge dev
git push
git checkout dev
```

پیش از این کار، شمارهٔ `CACHE` در `sw.js` را یکی بالا ببر تا گوشی‌ها نسخهٔ تازه را بگیرند.

---

## English

**Gahnameh** is a minimal Persian calendar web app, designed and engineered by **Bahman Ashtari**. It shows the current month in the Solar (Khorshidi), Imperial and Zoroastrian calendars.

- **Use:** open https://bahmanashtari.github.io/gahnameh/, pick a calendar from the tabs under the logo, swipe or use the arrows to change months, and tap a day to see it in every calendar. The palette button beside the logo opens *رنگ زمینه* (Theme): pick light, dark or automatic mode and one of four accent colors.
- **Android:** open in Chrome, then ⋮ menu, then *Install app* or *Add to Home screen*.
- **iPhone / iPad:** open in Safari, then Share, then *Add to Home Screen*.
- **Desktop:** open in Chrome or Edge, then click the install icon in the address bar.
- **Privacy:** no tracking, no third-party code, no data leaves the device. Works offline after the first visit.

© 2026 Bahman Ashtari. Font: [Vazirmatn](https://github.com/rastikerdar/vazirmatn), SIL Open Font License 1.1 (`fonts/OFL.txt`).
