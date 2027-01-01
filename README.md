# حراج الجمعة

لعبة تجارة ومفاوضات 2D بالمتصفح. صفحة ثابتة بدون خطوة بناء: افتح `index.html`.

- `data.js`: الأغراض والبائعين والزباين والأدوات والأسعار
- `items.js`: بضائع إضافية، كل غرض بسطر واحد (بياناته وكلامه ورسمه)
- `lines.js`: كلام البائعين والزباين
- `people.js`: هوية كل زبون وطبعه في المفاوضة
- `art.js`: كل الرسومات (SVG بالكود)
- `game.js`: منطق اللعبة والشاشات

الخطوط Lalezar وTajawal برخصة SIL OFL.

## الأهداف والمتعة
`fun.js`: أهداف اليوم والأوسمة وموضة اليوم. زِد سطر = هدف أو وسام جديد.

## الأصوات
- كل جملة ملف في `voices-src/`، واللعبة تستخدم ملف مجمّع لكل شخصية في `voices/` مع فهرس `voices.js`.
- لو تغيّر النص: احذف ملف الجملة من `voices-src/` وشغّل `node tools/script.js` ثم `python3 tools/fasih_make.py raw lines` و `python3 tools/fasih_pack.py raw` (الأصوات من FasihTTS، ويولّد اللي مو موجود في `raw` بس. الأرقام: `numbers` بدل `lines`).
- صوت كل شخصية محدد في `tools/fasih-map.json` (القديم من ElevenLabs في `tools/voice-map.json`).
