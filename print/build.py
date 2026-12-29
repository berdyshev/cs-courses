#!/usr/bin/env python3
"""md-роздатка -> HTML (pandoc) -> PDF A4 (Chromium) + PDF у відтінках сірого.
Використання: python3 print/build.py tinkercad/lesson1/handout.md out_dir"""
import re, subprocess, sys, pathlib, shutil
src = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]).resolve(); out.mkdir(parents=True, exist_ok=True)
here = pathlib.Path(__file__).resolve().parent
name = src.parent.name + "-" + src.stem
body = subprocess.check_output(["pandoc", "-f", "markdown", "-t", "html", "--wrap=none", str(src)], text=True)
title = re.search(r'^title:\s*"?(.*?)"?\s*$', src.read_text(), re.M).group(1)
body = re.sub(r'src="([^"]+)"', lambda m: 'src="%s"' % (src.parent / m.group(1)).resolve(), body)
# 1. «Варто знати» — звичайний розділ, як і «Завдання» (без рамки)
# 2. абзац лише з <strong> -> підзаголовок
body = re.sub(r'<p>(<strong>[^<]+</strong>)</p>', r'<p class="sub">\1</p>', body)
# 2b. текст + малюнок в одному абзаці -> розділити
def split_p(m):
    parts = re.split(r'(<img [^>]*>)', m.group(1)); out = []
    for x in parts:
        x = x.strip()
        if not x: continue
        out.append(f'<p>{x}</p>' if not x.startswith('<img') else f'<p>{x}</p>')
    return "".join(out)
body = re.sub(r'<p>((?:(?!</p>).)*?<img (?:(?!</p>).)*?)</p>', split_p, body, flags=re.S)
# розрив сторінки перед підзаголовком: --break-before "Ріжки"
for i, a in enumerate(sys.argv):
    if a == "--break-before":
        body = body.replace(f'<p class="sub"><strong>{sys.argv[i+1]}</strong></p>', f'<p class="sub pb"><strong>{sys.argv[i+1]}</strong></p>')
# 3. абзац з одним малюнком
body = re.sub(r'<p>(<img [^>]*>)</p>', r'<p class="img">\1</p>', body)
body = re.sub(r'<p>(<img [^>]*>)\s*</p>', r'<p class="img">\1</p>', body)
# 3b. скріншоти інтерфейсу: потрібні великі й читабельні.
# Обрізаємо до потрібної частини; "half" = обтікання, але ширше за звичайні (46%); "ui" = на всю ширину
CROP = {"live-codeblocks": (0, 0, .62, 1), "u9-p24_30": (0, 0, .43, 1), "u9-p25_31": (0, 0, .545, 1)}
HALF = ("u8-editor", "live-codeblocks")
WIDE = ("live-editor",)
LEFT = ()
BLOCKS = ("u9-p24_30", "u9-p25_31")
from PIL import Image
def ui_img(m):
    path = m.group(1); stem = pathlib.Path(path).stem
    if stem in CROP:
        im = Image.open(path); w, h = im.size; x0, y0, x1, y1 = CROP[stem]
        new = out / (stem + "-crop.png"); im.crop((int(x0*w), int(y0*h), int(x1*w), int(y1*h))).save(new); path = str(new)
    cls = "img blocks" if stem in BLOCKS else "img half" if stem in HALF else "img wide" if stem in WIDE else "img left" if stem in LEFT else "img"
    return f'<p class="{cls}"><img src="{path}"></p>'
body = re.sub(r'<p class="img"><img [^>]*src="([^"]+)"[^>]*></p>', ui_img, body)
# 4. підпис під малюнком: <p><em>…</em></p> одразу після p.img
body = re.sub(r'(<p class="img[^"]*">.*?</p>\s*)<p><em>(.*?)</em></p>', r'\1<p class="cap">\2</p>', body, flags=re.S)
# 5. остання фраза «У кінці уроку…»
body = re.sub(r'<p>(У кінці уроку[^<]*(?:<[^>]+>[^<]*)*)</p>\s*$', r'<p class="finish">\1</p>', body.strip(), flags=re.S)
# кінцевий блок («Самостійно» + фраза «У кінці уроку…») не розриваємо: на нову сторінку йде цілим
i = body.rfind('<p class="sub">'); j = body.rfind('<h2')
if i > j and 'class="finish"' in body[i:]:
    body = body[:i] + '<div class="tail">' + body[i:] + '</div>'
html = f'<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>{title}</title><link rel="stylesheet" href="print.css"></head><body><h1>{title}</h1>\n{body}</body></html>'
# відносні шляхи до малюнків -> абсолютні
html = re.sub(r'src="([^"]+)"', lambda m: 'src="%s"' % ((src.parent / m.group(1)).resolve().as_uri() if not m.group(1).startswith(("http","file")) else m.group(1)), html)
page = out / (name + ".html"); page.write_text(html)
shutil.copy(here / "print.css", out); shutil.copy(here / "fonts.css", out); shutil.copytree(here / "fonts", out / "fonts", dirs_exist_ok=True)
pdf = out / (name + ".pdf")
js = f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage();
await p.goto('{page.as_uri()}',{{waitUntil:'networkidle'}});await p.evaluate(()=>document.fonts.ready);
await p.pdf({{path:'{pdf}',format:'A4',printBackground:true,preferCSSPageSize:true}});
await p.setViewportSize({{width:900,height:1100}});await p.screenshot({{path:'{out/(name+"-screen.png")}',fullPage:true}});await b.close();}})()"""
subprocess.check_call(["node", "-e", js])
# сірий PDF: растеризація у відтінки сірого 200 dpi
subprocess.check_call(["pdftoppm", "-gray", "-r", "200", "-png", str(pdf), str(out / name)])
from PIL import Image
pages = sorted(out.glob(name + "-[0-9]*.png")); ims = [Image.open(p).convert("L") for p in pages]
ims[0].save(out / (name + "-gray.pdf"), save_all=True, append_images=ims[1:], resolution=200)
print(len(pages), "стор.", pdf)
