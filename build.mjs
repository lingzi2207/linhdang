// Dựng web tĩnh: đọc content/*.json, ghi ra dist/. Không cần cài thêm gói nào.
import { readFileSync as doc, writeFileSync as ghi, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
const J = (f) => JSON.parse(doc(new URL(`content/${f}.json`, import.meta.url)));
const xemThu = process.argv.includes('--xem-thu');
const ra = xemThu ? 'xem-thu' : 'dist';
const chung = J('chung'), sach = J('sach'), chu = { vi: J('vi'), en: J('en') }, mau = J('mau'), M = mau[chung.mau];
// Bảng màu đang dùng: khoá "mau" trong content/chung.json, các bảng nằm ở content/mau.json
const bangMau = (m, g = '') => `${g || ':root'}{${Object.entries(m.bien).map(([k, v]) => `--${k}:${v}`).join(';')};--focus:var(--chinh)}` + Object.entries(m.sach).map(([k, [b, c = '#fff', n]]) => `${g} .${k}{--b:${b};--c:${c}${n ? `;--n:${n}` : ''}}`).join('');
const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const t = (v, l) => (v && typeof v === 'object' ? v[l] : v) || '';
const so = (s) => s.replace(/\D/g, '').replace(/^0/, '84');
const vung = {
  latin: 'U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2009,U+200B,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2032-2033,U+2039-203A,U+2044,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215',
  'latin-ext': 'U+100-101,U+104-10F,U+112-127,U+12A-130,U+132-151,U+154-167,U+16A-17F,U+1C4-24F',
  vietnamese: 'U+102-103,U+110-111,U+128-129,U+168-169,U+1A0-1A1,U+1AF-1B0,U+300-301,U+303-304,U+308-309,U+323,U+1EA0-1EF9,U+20AB',
};
const phong = (g) => Object.entries(vung).map(([k, r]) => [
  ['Alegreya', '400 900', `alegreya-${k}-wght-normal`], ['Alegreya Sans', 400, `alegreya-sans-${k}-400-normal`], ['Alegreya Sans', 700, `alegreya-sans-${k}-700-normal`],
].map(([f, w, n]) => `@font-face{font-family:"${f}";font-weight:${w};font-display:swap;src:url(${g}fonts/${n}.woff2) format("woff2");unicode-range:${r}}`).join('')).join('');
const css = (g) => (phong(g) + (xemThu ? '' : bangMau(M)) + doc('src/style.css', 'utf8')).replace(/\/\*[^]*?\*\//g, '').replace(/\n/g, '');
const js = doc('src/app.js', 'utf8');

const than = (l, g) => {
  const c = chu[l], thu = (s) => `mailto:${chung.email}${s ? `?subject=${encodeURIComponent(s)}` : ''}`;
  const menu = Object.entries(c.menu).map(([id, n]) => `<a href="#${id}">${e(n)}</a>`);
  const nn = ['vi', 'en'].map((k) => `<a href="${xemThu ? '#dau' : k === 'vi' ? '/' : '/en/'}" hreflang="${k}" lang="${k}" data-ngon-ngu="${k}"${k === l ? ' aria-current="true"' : ''}><span class="an">${k === 'vi' ? 'Tiếng Việt' : 'English'} </span>${k.toUpperCase()}</a>`).join('');
  const gay = sach.map((s) => `<a class="gay ${s.gay.mau}${s.gay.nhan ? ' nhan' : ''}" style="--cao:${s.gay.cao};--day:${s.gay.day};--co:${s.gay.co};--cp:${s.gay.co}px" href="#sach-${s.id}"><b lang="vi">${e(s.ten)}</b><span class="an">, ${e(t(s.vai_tro, l))}</span><i aria-hidden="true">${e(s.noi[0] === 'N' ? 'T' : s.noi[0])}</i></a>`).join('');
  const hang = sach.map((s) => `<li id="sach-${s.id}" class="${s.gay.mau}" data-nhom="${s.nhom}"><span></span><div class="td"><h3 lang="vi">${e(s.ten)}</h3>${[t(s.phu, l), t(s.tac_gia, l)].filter(Boolean).map((x) => `<small>${e(x)}</small>`).join('')}</div><div class="vt"><strong>${e(t(s.vai_tro, l))}</strong><small>${e(t(s.loai, l))}</small></div><div class="nha">${e(s.noi)}</div><div class="nam">${e(s.nam)}</div></li>`).join('');
  const G = c.gioi_thieu, D = c.dich_vu, K = c.kinh_nghiem, H = c.lien_he;
  return `<a class="bo-qua" href="#noi-dung">${e(c.bo_qua)}</a>
<header id="dau"><div class="trong"><a class="ten-hieu" href="#dau">Linh Đặng</a><nav aria-label="${e(c.mo_menu)}">${menu.join('')}</nav><details><summary>${e(c.mo_menu)}</summary><ul>${menu.map((m) => `<li>${m}</li>`).join('')}</ul></details><div class="nn" role="group" aria-label="${e(c.ngon_ngu)}">${nn}</div></div></header>
<main id="noi-dung">
<section class="mo"><div class="trong"><div class="chu"><h1>${e(c.h1)}</h1><div><p>${e(c.mo_dau)}</p><div class="nut"><a class="nut-chinh" href="#lien-he">${e(c.nut_chinh)}</a><a class="nut-phu" href="#du-an">${e(c.nut_phu)}</a></div></div></div>
<nav class="ke" aria-label="${e(c.ke_sach)}">${gay}</nav></div><div class="van"></div></section>
<section class="dai" id="du-an"><div class="trong"><div class="dau-muc"><h2>${e(c.sach.h2)}</h2><p>${e(c.sach.p)}</p></div>
<div class="loc" role="group" aria-label="${e(c.sach.loc_nhan)}">${Object.entries(c.sach.loc).map(([k, n]) => `<button type="button" data-loc="${k}" aria-pressed="${k === 'tat-ca'}">${e(n)}</button>`).join('')}</div>
<p class="dem" role="status" data-mau="${e(c.sach.dang_xem)}">${e(c.sach.dang_xem.replace('{n}', sach.length).replace('{t}', sach.length))}</p><ul class="muc-luc">${hang}</ul></div></section>
<section class="dai gt" id="gioi-thieu"><div class="trong"><div class="hai"><picture><source srcset="${g}linh.webp" type="image/webp"><img src="${g}linh.jpg" width="635" height="635" loading="lazy" alt="${e(G.anh)}"></picture><div><h2>${e(G.h2)}</h2>
<div class="ho-ten" lang="vi"><span><small class="tren" lang="${l}">${e(G.ten.ho)}</small>Đặng Thị</span><span><small class="tren" lang="${l}">${e(G.ten.ten)}</small><span>Tuyết <span class="goi">Linh<small lang="${l}">${e(G.ten.goi)}</small></span></span></span></div>
${G.p.map((p) => `<p>${e(p)}</p>`).join('')}</div></div><h3 class="ntac">${e(G.nguyen_tac_h)}</h3><ul class="ba">${G.nguyen_tac.map(([a, b]) => `<li><h3>${e(a)}</h3><p>${e(b)}</p></li>`).join('')}</ul></div></section>
<section class="dai dv" id="dich-vu"><div class="trong"><h2>${e(D.h2)}</h2><ul class="bon">${D.muc.map((m) => `<li><h3>${e(m.ten)}</h3><p>${e(m.p)}</p><ul>${m.ds.map((x) => `<li>${e(x)}</li>`).join('')}</ul><p class="kq"><span>${e(D.nhan)}:</span> ${e(m.kq)}</p><a href="${thu(m.ten)}">${e(D.nut)}</a></li>`).join('')}</ul></div></section>
<section class="dai kn" id="kinh-nghiem"><div class="trong"><h2>${e(K.h2)}</h2><div class="hai"><ol>${K.muc.map(([n, v, o, m]) => `<li><time>${e(n)}</time><div><h3>${e(v)}</h3><p class="noi">${e(o)}</p><p>${e(m)}</p></div></li>`).join('')}</ol>
<aside><h3>${e(K.hoc_h)}</h3><ul>${K.hoc.map((x) => `<li>${e(x)}</li>`).join('')}</ul><h3>${e(K.doi_tac_h)}</h3><ul class="dt" lang="vi">${chung.doi_tac.map((x) => `<li>${e(x)}</li>`).join('')}</ul></aside></div></div></section>
<section class="dai lh" id="lien-he"><div class="trong"><h2>${e(H.h2)}</h2><p>${e(H.p)}</p><a class="thu" href="${thu('')}">${e(chung.email)}</a>
<button type="button" id="chep" aria-live="polite" data-thu="${e(chung.email)}" data-nhan="${e(H.chep)}" data-xong="${e(H.da_chep)}" data-loi="${e(H.loi_chep)}">${e(H.chep)}</button>
<dl>${chung.dien_thoai ? `<div><dt>${e(H.dien_thoai)}</dt><dd><a href="tel:+${so(chung.dien_thoai)}">${e(chung.dien_thoai)}</a></dd></div>` : ''}${chung.zalo ? `<div><dt>Zalo</dt><dd><a href="https://zalo.me/${chung.zalo.replace(/\D/g, '')}" rel="noopener" target="_blank">${e(chung.zalo)}</a></dd></div>` : ''}${chung.linkedin ? `<div><dt>LinkedIn</dt><dd><a href="${chung.linkedin}" rel="me noopener" target="_blank">linh-dang-2207</a></dd></div>` : ''}${chung.facebook ? `<div><dt>Facebook</dt><dd><a href="${chung.facebook}" rel="me noopener" target="_blank">Linh Đặng</a></dd></div>` : ''}<div><dt>${e(H.noi)}</dt><dd><span style="display:inline-flex;min-height:44px;align-items:center">${e(H.noi_v)}</span></dd></div></dl></div></section>
</main><footer><div class="trong"><span>© ${new Date().getFullYear()} Đặng Thị Tuyết Linh. ${e(c.chan)}</span><a href="#dau">${e(c.len_dau)}</a></div></footer>`;
};

const BIEU = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="${M.bien.mo}"/><path d="M6 8h5v18H6z" fill="${M.sach.son[0]}"/><path d="M12 5h6v21h-6z" fill="${M.sach.vang[0]}"/><path d="M19 10h4v16h-4z" fill="${M.sach.trang[0]}"/><path d="M24 7h3v19h-3z" fill="${M.sach.lam[0]}"/></svg>`;
const D = chung.ten_mien;
const dauTrang = (l) => {
  const c = chu[l], u = l === 'vi' ? '/' : '/en/';
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: 'Đặng Thị Tuyết Linh', alternateName: 'Linh Đặng', url: D + '/', image: D + '/linh.jpg', email: `mailto:${chung.email}`, jobTitle: l === 'vi' ? ['Biên tập viên', 'Dịch giả'] : ['Book editor', 'Translator'], knowsLanguage: ['vi', 'ja', 'en'], address: { '@type': 'PostalAddress', addressLocality: 'Ho Chi Minh City', addressCountry: 'VN' }, sameAs: [chung.linkedin, chung.facebook].filter(Boolean) };
  return `<title>${e(c.title)}</title><meta name="description" content="${e(c.description)}"><link rel="canonical" href="${D + u}"><link rel="alternate" hreflang="vi" href="${D}/"><link rel="alternate" hreflang="en" href="${D}/en/"><link rel="alternate" hreflang="x-default" href="${D}/">
<meta property="og:type" content="website"><meta property="og:url" content="${D + u}"><meta property="og:site_name" content="Linh Đặng"><meta property="og:locale" content="${l === 'vi' ? 'vi_VN' : 'en_US'}"><meta property="og:title" content="${e(c.title)}"><meta property="og:description" content="${e(c.description)}"><meta property="og:image" content="${D}/chia-se-${l}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${e(c.title)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${M.bien.mo}"><link rel="icon" href="/bieu-tuong.svg" type="image/svg+xml"><link rel="preload" href="/fonts/alegreya-vietnamese-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/alegreya-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
};
const vo = (l, dau, body, g = '/') => `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${dau}<style>${css(g)}</style></head><body>${body}</body></html>`;

rmSync(ra, { recursive: true, force: true }); mkdirSync(ra, { recursive: true });
cpSync('public', ra, { recursive: true });
if (xemThu) {
  // Bản xem thử: một tệp, đổi ngôn ngữ và bảng màu ngay trong trang
  const ds = process.argv.includes('--so-mau') ? Object.keys(mau).filter((k) => k !== chung.mau).concat(chung.mau) : [chung.mau];
  const cssMau = Object.entries(mau).filter(([k]) => ds.includes(k)).map(([k, m]) => bangMau(m, `[data-mau=${k}]`)).join('')
    + `body{padding-bottom:78px}.chon-mau{position:fixed;inset:auto 0 0;z-index:8;background:#fff;color:#22262d;box-shadow:0 -4px 22px #0000002e;padding:7px max(10px,env(safe-area-inset-left,0px)) calc(7px + env(safe-area-inset-bottom,0px));display:flex;justify-content:center;gap:4px}.chon-mau button{flex:1 1 0;max-width:190px;min-height:58px;white-space:nowrap;font:400 14px/1.15 var(--than);background:none;color:inherit;border:2px solid transparent;border-radius:6px;padding:5px 3px;cursor:pointer;display:grid;gap:5px;align-content:center}.chon-mau button:hover{background:#f1f1ef}.chon-mau button:focus-visible{outline:3px solid #22262d;outline-offset:-3px}.chon-mau [aria-pressed=true]{border-color:#22262d;font-weight:700}.chon-mau i{display:flex;height:20px;border-radius:3px;overflow:hidden;box-shadow:inset 0 0 0 1px #00000026}.chon-mau i u{flex:1}`;
  const thanhMau = ds.length > 1 ? `<aside class="chon-mau" aria-label="Bảng màu">${ds.map((k, i) => { const m = mau[k]; return `<button type="button" data-chon="${k}" aria-pressed="${!i}"><i aria-hidden="true">${[m.bien.mo, m.bien.nut, m.bien.dv, m.sach.son[0], m.sach.luc[0]].map((x) => `<u style="background:${x}"></u>`).join('')}</i>${k === chung.mau ? '' : `${i + 1}. `}${e(m.ten.vi)}</button>`; }).join('')}</aside>` : '';
  const doiMau = ds.length > 1 ? `<script>for(const b of document.querySelectorAll('[data-chon]'))b.onclick=()=>{document.documentElement.dataset.mau=b.dataset.chon;for(const x of document.querySelectorAll('[data-chon]'))x.setAttribute('aria-pressed',x===b)}</script>` : '';
  const dau = `<title>Web Linh Đặng</title><meta name="claude:search" content="Bản xem thử web cá nhân của một biên tập viên và dịch giả sách: kệ sách bấm được, danh mục sách lọc theo phần việc, giới thiệu, dịch vụ, kinh nghiệm, liên hệ. Có bản tiếng Việt và tiếng Anh${process.argv.includes('--so-mau') ? ', và một thanh ở đáy trang để đổi qua lại giữa các bảng màu' : ''}. Portfolio website preview.">`;
  const doi = `for(const a of document.querySelectorAll('[data-ngon-ngu]'))a.onclick=(v)=>{v.preventDefault();const l=a.dataset.ngonNgu;if(l===document.documentElement.lang)return;const y=scrollY;document.documentElement.lang=l;goc.innerHTML=ban[l].innerHTML;batTrang();ganNN();scrollTo({top:y,behavior:'instant'})}`;
  ghi(`${ra}/index.html`, vo('vi', dau + `<style>${cssMau}</style>`, `<div id="goc">${than('vi', '')}</div><template id="ban-vi">${than('vi', '')}</template><template id="ban-en">${than('en', '')}</template><script>${js}</script><script>{const goc=document.getElementById('goc'),ban={vi:document.getElementById('ban-vi'),en:document.getElementById('ban-en')};const ganNN=()=>{${doi}};ganNN()}</script>${thanhMau}${doiMau}`, '').replace('<html ', `<html data-mau="${ds[0]}" `));
} else {
  const cu = `<script>if(/[?&]lang=en/.test(location.search))location.replace('/en/'+location.hash)</script>`; // liên kết của web cũ
  ghi(`${ra}/index.html`, vo('vi', cu + dauTrang('vi'), than('vi', '/') + `<script>${js}</script>`));
  mkdirSync(`${ra}/en`); ghi(`${ra}/en/index.html`, vo('en', dauTrang('en'), than('en', '/') + `<script>${js}</script>`));
  const k = (l) => `<div lang="${l}" style="margin-top:28px"><h1 style="font-size:44px">${e(chu[l].k404[0])}</h1><p style="margin:10px 0">${e(chu[l].k404[1])}</p><a href="${l === 'vi' ? '/' : '/en/'}">${e(chu[l].k404[2])}</a></div>`;
  ghi(`${ra}/404.html`, vo('vi', `<title>404 | Linh Đặng</title><meta name="robots" content="noindex"><link rel="icon" href="/bieu-tuong.svg">`, `<main class="dai" style="background:var(--mo);color:var(--mo-chu);min-height:100vh"><div class="trong">${k('vi')}${k('en')}</div></main>`));
  ghi(`${ra}/bieu-tuong.svg`, BIEU);
  ghi(`${ra}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${D}/sitemap.xml\n`);
  ghi(`${ra}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${['/', '/en/'].map((u) => `<url><loc>${D + u}</loc><xhtml:link rel="alternate" hreflang="vi" href="${D}/"/><xhtml:link rel="alternate" hreflang="en" href="${D}/en/"/></url>`).join('')}</urlset>\n`);
  ghi(`${ra}/_headers`, `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
}
console.log('Xong:', ra);
