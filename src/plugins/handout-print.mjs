// Розмітка роздруківок: додає класи елементам верхнього рівня, щоб стилі друку
// (src/styles/global.css, @media print) могли оформити підзаголовки, малюнки й кінцівку.
// Правила: p.sub — абзац лише з жирного тексту; figure.img — малюнок разом із підписом (figcaption),
// у md це абзац з одним ![](…) і, за потреби, курсивний абзац одразу після нього; p.finish — останній абзац «У кінці уроку…»;
// div.tail — останній короткий розділ («Самостійно»,  (не розриваються між сторінками).
const isWs = (n) => n.type === 'text' && !n.value.trim();
const el = (n, tag) => n.type === 'element' && (!tag || n.tagName === tag);
const kids = (n) => (n.children || []).filter((c) => !isWs(c));
const addClass = (n, ...c) => { n.properties ||= {}; n.properties.className = [...(n.properties.className || []), ...c]; };
const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
const stem = (src = '') => (src.split('/').pop() || '').replace(/\..*$/, '');

// Скріншоти: ширина (частка рядка), обрізання справа (частка зображення, що лишається)
const CROP = { 'live-codeblocks': 0.62, 'u9-p24_30': 0.43, 'u9-p25_31': 0.545 };
const HALF = ['u8-editor', 'live-codeblocks'];
const WIDE = ['live-editor', 'salaries-ready', 'shoes-ready', 'pivot-sum', 'credit-ready', 'scale-cut', 'chart-stacked'];
// data-analysis: широкі таблиці з діаграмами — на всю ширину, без обтікання
const FULL = ['charts-basic-ready', 'charts2-ready', 'deposit-ready', 'trains-ready', 'trip-ready', 'births-ready', 'users-part', 'trend-ready', 'climate-ready', 'pivot-dates', 'box-ready', 'fence-ready', 'infographic', 'canva-chart', 'scheme-trains'];
const BLOCKS = ['u9-p24_30', 'u9-p25_31'];

export default function handoutPrint() {
  return (tree) => {
    const out = [];
    for (const n of tree.children) {
      // абзац «текст + малюнок» → окремі абзаци
      if (el(n, 'p') && n.children.some((c) => el(c, 'img')) && kids(n).length > 1) {
        let cur = [];
        const flush = () => { if (cur.some((c) => !isWs(c))) out.push({ type: 'element', tagName: 'p', properties: {}, children: cur }); cur = []; };
        for (const c of n.children) { if (el(c, 'img')) { flush(); cur.push(c); flush(); } else cur.push(c); }
        flush();
      } else out.push(n);
    }
    out.forEach((n) => {
      if (!el(n, 'p')) return;
      // на сторінці може бути кілька завдань: рамка «У кінці уроку…» потрібна кожному
      if (text(n).startsWith('У кінці уроку')) addClass(n, 'finish');
      const k = kids(n);
      if (k.length === 1 && el(k[0], 'strong')) addClass(n, 'sub');
      else if (k.length === 1 && el(k[0], 'img')) {
        const s = stem(String(k[0].properties?.src));
        n.tagName = 'figure';
        n.children = [k[0]];
        addClass(n, 'img');
        if (FULL.includes(s)) addClass(n, 'full');
        else if (BLOCKS.includes(s)) addClass(n, 'blocks');
        else if (HALF.includes(s)) addClass(n, 'half');
        else if (WIDE.includes(s)) addClass(n, 'wide');
        if (CROP[s]) {
          addClass(n, 'crop');
          n.children = [{ type: 'element', tagName: 'span', properties: { className: ['frame'], style: `--keep:${CROP[s]}` }, children: [k[0]] }];
        }
      }
    });
    // курсивний абзац одразу після малюнка стає його підписом
    for (let i = 0; i < out.length; i++) {
      if (!el(out[i], 'figure')) continue;
      let j = i + 1;
      while (out[j] && isWs(out[j])) j++;
      const c = out[j] && el(out[j], 'p') ? kids(out[j]) : [];
      if (c.length === 1 && el(c[0], 'em')) {
        out[i].children.push({ type: 'element', tagName: 'figcaption', properties: {}, children: c[0].children });
        out.splice(i + 1, j - i);
      }
    }
    const last = out.filter((n) => !isWs(n)).at(-1);
    if (last && el(last, 'p') && text(last).startsWith('У кінці уроку')) {
      // останній розділ («Самостійно» як ## або жирний рядок) — короткий: тримаємо його з рамкою разом
      let head = -1;
      out.forEach((n, i) => { if (el(n, 'h2') || (el(n, 'p') && n.properties?.className?.includes('sub'))) head = i; });
      if (head >= 0 && out.slice(head).filter((n) => !isWs(n)).length <= 4) {
        const tail = out.splice(head);
        out.push({ type: 'element', tagName: 'div', properties: { className: ['tail'] }, children: tail });
      }
    }
    tree.children = out;
  };
}
