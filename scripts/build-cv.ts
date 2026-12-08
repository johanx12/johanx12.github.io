/**
 * Generates ATS-friendly CVs (selectable text, single column, no graphics) and the OG image
 * from the same data the site uses. Editable source = src/config + src/data (+ this template).
 * Usage: npm run cv
 */
import { chromium } from '@playwright/test';
import { writeFileSync, mkdirSync } from 'node:fs';
import { profile, links, cvFiles } from '../src/config/profile.ts';
import { services } from '../src/data/services.ts';
import { technologies } from '../src/data/technologies.ts';
import { timeline } from '../src/data/timeline.ts';
import { projects } from '../src/data/projects.ts';
import type { Lang } from '../src/types/content.ts';

const L = {
  es: { profile: 'Perfil', skills: 'Competencias técnicas', areas: 'Áreas', education: 'Formación', experience: 'Experiencia', projects: 'Proyectos', languages: 'Idiomas', contact: 'Contacto', cat: { language: 'Lenguajes', framework: 'Frameworks', database: 'Bases de datos', tooling: 'Herramientas', ai: 'IA' } },
  en: { profile: 'Profile', skills: 'Technical skills', areas: 'Areas', education: 'Education', experience: 'Experience', projects: 'Projects', languages: 'Languages', contact: 'Contact', cat: { language: 'Languages', framework: 'Frameworks', database: 'Databases', tooling: 'Tools', ai: 'AI' } },
} as const;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function cvHtml(lang: Lang): string {
  const l = L[lang];
  const contact = links.filter((x) => x.href).map((x) => esc(x.href!.replace(/^mailto:/, '')));
  const tech = (Object.keys(l.cat) as (keyof typeof l.cat)[])
    .map((c) => [l.cat[c], technologies.filter((t) => t.category === c && t.level !== 'pending').map((t) => t.name)] as const)
    .filter(([, n]) => n.length);
  const entries = (kind: 'education' | 'experience') =>
    timeline.filter((e) => e.kind === kind).sort((a, b) => a.order - b.order).map((e) =>
      `<h3>${esc(e.title[lang])} — ${esc(e.organization[lang])}${e.start ? ` (${e.start} – ${e.end ?? ''})` : ''}</h3><p>${esc(e.description[lang])}</p>`).join('');
  const pubs = projects.filter((p) => p.visibility === 'public');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${profile.name} — CV</title><style>
    body{font-family:Arial,Helvetica,sans-serif;color:#111;font-size:10.5pt;line-height:1.4;margin:0}
    h1{font-size:22pt;margin:0}h2{font-size:12pt;text-transform:uppercase;border-bottom:1px solid #7928CA;margin:16px 0 6px;padding-bottom:2px}
    h3{font-size:10.5pt;margin:8px 0 2px}p{margin:0 0 4px}ul{margin:0;padding-left:18px}.sub{font-size:12pt;margin:2px 0 6px}
  </style></head><body>
  <h1>${esc(profile.name)}</h1><p class="sub">${esc(profile.title[lang])} · ${esc(profile.country[lang])}</p>
  ${contact.length ? `<p>${contact.join(' · ')}</p>` : ''}
  <h2>${l.profile}</h2>${profile.about[lang].map((p) => `<p>${esc(p)}</p>`).join('')}
  <h2>${l.areas}</h2><ul>${services.filter((s) => s.confirmed).map((s) => `<li>${esc(s.title[lang])}: ${esc(s.description[lang])}</li>`).join('')}</ul>
  ${tech.length ? `<h2>${l.skills}</h2><ul>${tech.map(([c, n]) => `<li>${c}: ${n.map(esc).join(', ')}</li>`).join('')}</ul>` : ''}
  <h2>${l.experience}</h2>${entries('experience')}
  ${pubs.length ? `<h2>${l.projects}</h2>${pubs.map((p) => `<h3>${esc(p.name)}</h3><p>${esc(p.description[lang])}</p>`).join('')}` : ''}
  <h2>${l.education}</h2>${entries('education')}
  <h2>${l.languages}</h2><p>${profile.languages.map((x) => `${esc(x.name[lang])} (${esc(x.level[lang])})`).join(' · ')}</p>
  </body></html>`;
}

const ogHtml = `<html><body style="margin:0;width:1200px;height:630px;background:#09090B;color:#F5F5F5;font-family:'Arial Narrow',Arial,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box">
  <div style="font-size:26px;color:#B66AFF;letter-spacing:4px">J&amp;S DEVWORKS</div>
  <div style="font-size:120px;font-weight:800;line-height:.95;text-transform:uppercase"><span style="color:#B66AFF">Johan</span> Ortega</div>
  <div style="font-size:40px;margin-top:20px;text-transform:uppercase">Full Stack &amp; AI Developer</div>
  <div style="font-size:26px;margin-top:24px;color:#A1A1AA">I BUILD WHAT I IMAGINE.</div></body></html>`;

if (import.meta.main) {
  mkdirSync('public/documents', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const lang of ['es', 'en'] as const) {
    writeFileSync(`docs/cv/cv.${lang}.html`, cvHtml(lang));
    await page.setContent(cvHtml(lang));
    await page.pdf({ path: `public/${cvFiles[lang]}`, format: 'A4', margin: { top: '16mm', bottom: '16mm', left: '16mm', right: '16mm' }, tagged: true });
  }
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(ogHtml);
  await page.screenshot({ path: 'public/images/og.png' });
  await browser.close();
  console.log('CV ES/EN + og.png generated');
}
