// Малюнки курсів лежать у <курс>/img (їх бачить і GitHub у md). Сайт віддає їх як є, без стиснення Astro
// (різкі знімки для друку; без проблем зі шляхами при base=/cs-courses).
//  - remark: ../img/x.png у md -> {base}/img/<курс>/x.png
//  - інтеграція: dev-сервер і збірка віддають <курс>/img за адресою {base}/img/<курс>/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = ['tinkercad', 'databases', 'data-analysis', 'audio-video'];
const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
let BASE = '';

export function courseImagesRemark() {
  return (tree, file) => {
    if (!file?.path) return;
    const walk = (n) => {
      if (n.type === 'image' && n.url && !/^(https?:|\/|data:)/.test(n.url)) {
        const abs = path.resolve(path.dirname(file.path), n.url);
        for (const c of COURSES) {
          const dir = path.join(ROOT, c, 'img') + path.sep;
          if (abs.startsWith(dir)) { n.url = `${BASE}/img/${c}/${abs.slice(dir.length).split(path.sep).join('/')}`; break; }
        }
      }
      (n.children || []).forEach(walk);
    };
    walk(tree);
  };
}

export default function courseImages() {
  return {
    name: 'course-images',
    hooks: {
      'astro:config:setup': ({ config }) => { BASE = (config.base || '').replace(/\/$/, ''); },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          // Vite може віддавати URL і з base, і без нього
          const url = decodeURIComponent((req.url || '').split('?')[0]).replace(BASE + '/', '/');
          const m = url.match(/^\/img\/([^/]+)\/(.+)$/);
          if (!m || !COURSES.includes(m[1])) return next();
          const f = path.join(ROOT, m[1], 'img', path.normalize(m[2]).replace(/^(\.\.[/\\])+/, ''));
          if (!fs.existsSync(f) || !fs.statSync(f).isFile()) return next();
          res.setHeader('content-type', TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream');
          fs.createReadStream(f).pipe(res);
        });
      },
      'astro:build:done': ({ dir }) => {
        const out = new URL(dir).pathname.replace(/^\/([A-Za-z]:)/, '$1');
        for (const c of COURSES) {
          const src = path.join(ROOT, c, 'img');
          if (fs.existsSync(src)) fs.cpSync(src, path.join(out, 'img', c), { recursive: true });
        }
      },
    },
  };
}
