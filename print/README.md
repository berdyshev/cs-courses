# Єдиний друкований стиль

Джерело правди — `handout.md`. Один скрипт дає PDF для друку (A4, ч/б-безпечний) і той самий PDF для Classroom.

    python3 print/build.py tinkercad/lesson1/handout.md out/

Стиль: `print.css`. Шрифти PT Sans / PT Mono (SIL OFL, кирилиця): `fonts/`.
Вимоги: pandoc, Node + playwright (Chromium), poppler (`pdftoppm`), Pillow.

Розрив сторінки перед підзаголовком: `--break-before "Ріжки"` (урок 10).
