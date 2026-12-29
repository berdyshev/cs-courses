# Друк роздруківок

Єдиний стиль друку живе у сайті, окремого шаблону немає.

- Стилі: `src/styles/global.css`, блок `@media print` (A4, поля 9/11 мм, PT Sans 10,5 pt, акцент #1f5a8c, H1 по центру без лінії, H2 капсом із лінією).
- Шрифти PT Sans / PT Mono (SIL OFL): `src/assets/fonts/`, підключення `src/styles/fonts.css`.
- Розмітка класів (`sub`, `img`, `cap`, `finish`, `tail`): `src/plugins/handout-print.mjs` (підключено в `astro.config.mjs`). Працює для будь-якого md-уроку; нічого в текстах уроків міняти не треба.
- Друк: кнопка «Друк» на сторінці уроку друкує поточну вкладку («Урок» або «Для вчителя / Домашнє»).
- PDF для Classroom і перевірки обсягу: `npm run build`, потім `NODE_PATH=$(npm root -g) node scripts/print-pdf.mjs out tinkercad/1 pygame-zero/3` (береться той самий CSS).
- Ліміт: урок ≤ 2 сторінки A4. У макет під окремі уроки не підлаштовуємо.
- Теорія для Classroom: файл `tinkercad/lessonN/theory.md` (front-matter `type: theory`) стає вкладкою «Теорія»; друкується тими самими стилями, схеми на всю ширину без обтікання. PDF: `node scripts/print-pdf.mjs out tinkercad/5:theory`. Заголовок вкладки «Теорія» береться з title у theory.md.
- Якщо змінили плагін `handout-print.mjs`: перед збіркою `rm -rf node_modules/.astro .astro dist` (Astro кешує відрендерений markdown).
- Малюнки: `<курс>/img/x.png` у md (`![](../img/x.png)`) сайт віддає як є за адресою `{base}/img/<курс>/x.png` (src/plugins/course-images.mjs: remark + інтеграція для dev і збірки). Без стиснення Astro, працює з base=/cs-courses. Новий курс із малюнками додати в COURSES у плагіні.
- Заголовки теорії: `##` легший (11,5 pt, лінія 0,75 pt), `###` — підзаголовок без лінії, `####` — курсив. У роздатці `##` великий (12 pt, лінія 2 pt).
