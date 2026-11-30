import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO } from '../src/seo/seoConfig.js';
import { getAllCaseStudySeo } from '../src/seo/caseStudySeo.js';
import { facts } from '../src/data/facts.js';
import { experiences } from '../src/data/experienceData.js';
import { caseStudies } from '../src/data/caseStudiesData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceTagText(html, regex, text) {
  return html.replace(regex, (_match, open, _old, close) => `${open}${escapeHtml(text)}${close}`);
}

function replaceAttrValue(html, regex, value) {
  return html.replace(regex, (_match, open, _old, close) => `${open}${escapeHtml(value)}${close}`);
}

function injectRouteSeo(baseHtml, meta) {
  let html = baseHtml;

  html = replaceTagText(html, /(<title>)([\s\S]*?)(<\/title>)/, meta.title);
  html = replaceAttrValue(html, /(<meta name="description" content=")([^"]*)(")/, meta.description);
  html = replaceAttrValue(html, /(<link rel="canonical" href=")([^"]*)(")/, meta.canonical);
  html = replaceAttrValue(html, /(<meta name="robots" content=")([^"]*)(")/, meta.robots);

  html = replaceAttrValue(html, /(<meta property="og:url" content=")([^"]*)(")/, meta.og.url);
  html = replaceAttrValue(html, /(<meta property="og:title" content=")([^"]*)(")/, meta.og.title);
  html = replaceAttrValue(html, /(<meta property="og:description" content=")([^"]*)(")/, meta.og.description);
  html = replaceAttrValue(html, /(<meta property="og:image" content=")([^"]*)(")/, meta.og.image);

  html = replaceAttrValue(html, /(<meta name="twitter:title" content=")([^"]*)(")/, meta.twitter.title);
  html = replaceAttrValue(html, /(<meta name="twitter:description" content=")([^"]*)(")/, meta.twitter.description);
  html = replaceAttrValue(html, /(<meta name="twitter:image" content=")([^"]*)(")/, meta.twitter.image);

  // Drop the JSON-LD baked into the built index.html (always the homepage's
  // Person schema) and inject this route's own set — CreativeWork/Breadcrumb
  // for case studies, Person for home/about, etc.
  html = html.replace(/\s*<script type="application\/ld\+json" data-seo="jsonld">[\s\S]*?<\/script>/, '');
  const jsonLdBlocks = (meta.jsonLd || [])
    .map(entry => `    <script type="application/ld+json" data-seo="jsonld">\n    ${JSON.stringify(entry)}\n    </script>`)
    .join('\n');
  html = html.replace('</head>', `${jsonLdBlocks}\n  </head>`);

  return html;
}

const ROOT_EMPTY = '<div id="root"></div>';

// ── Static body ──────────────────────────────────────────────────
// The real page is rendered by React. This is what sits inside #root before the
// script runs: the same facts, as plain HTML, so a crawler, a link preview or a
// visitor without JavaScript sees the headline, the four real numbers and the
// experience timeline (never an empty page, never a zero). React replaces it
// as soon as it mounts.
const STATIC_STYLE = `<style>
  .static-page{min-height:100vh;background:#072450;color:#fff;font-family:'DM Sans',system-ui,sans-serif;line-height:1.6}
  .static-page main{max-width:60rem;margin:0 auto;padding:6.5rem 1.5rem 4rem}
  .static-page h1{font-family:'Bebas Neue','DM Sans',sans-serif;font-weight:400;font-size:clamp(2.4rem,6vw,4.4rem);line-height:1;letter-spacing:.02em;margin:.8rem 0 0}
  .static-page h2{font-family:'Bebas Neue','DM Sans',sans-serif;font-weight:400;font-size:2.2rem;letter-spacing:.04em;margin:3.5rem 0 1rem}
  .static-page h3{font-size:1.1rem;margin:1.6rem 0 .1rem}
  .static-page a{color:#fff}
  .static-page .eyebrow{font-size:.8rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;margin:0}
  .static-page .lede{font-size:1.1rem;max-width:38rem;margin:1.2rem 0 0}
  .static-page .stats{display:flex;flex-wrap:wrap;gap:1.2rem 2.4rem;list-style:none;padding:1.3rem 0 0;margin:1.6rem 0 0;border-top:1px solid rgba(255,255,255,.28)}
  .static-page .stats strong{display:block;font-family:'Bebas Neue','DM Sans',sans-serif;font-weight:400;font-size:2.6rem;line-height:1}
  .static-page .meta{color:rgba(255,255,255,.82);font-size:.92rem;margin:0}
  .static-page li{margin:.35rem 0}
</style>`;

function staticContact() {
  return `<p><a href="mailto:${escapeHtml(facts.email)}">${escapeHtml(facts.email)}</a> · <a href="${escapeHtml(facts.linkedin)}">LinkedIn</a> · <a href="${escapeHtml(facts.github)}">GitHub</a> · <a href="${escapeHtml(facts.resumeFile)}">Resume</a></p>`;
}

function staticHome() {
  const stats = facts.stats
    .map((s) => `<li><strong>${escapeHtml(s.value)}</strong> ${escapeHtml(s.label)}</li>`)
    .join('');
  const timeline = experiences
    .map(
      (exp) =>
        `<h3>${escapeHtml(exp.role)}</h3><p class="meta">${escapeHtml(exp.company)} · ${escapeHtml(exp.period)} · ${escapeHtml(exp.location)}</p><ul>${exp.bullets
          .map((b) => `<li>${escapeHtml(b)}</li>`)
          .join('')}</ul>`
    )
    .join('');

  return `<p class="eyebrow">${escapeHtml(facts.headline)} · Toronto</p>
      <h1>${escapeHtml(facts.valueLine)}</h1>
      <p class="lede">${escapeHtml(facts.heroParagraph)}</p>
      <ul class="stats">${stats}</ul>
      <p class="meta" style="margin-top:1.4rem">${escapeHtml(facts.availability)} · ${escapeHtml(facts.workAuth)}</p>
      <h2>Experience</h2>
      ${timeline}
      <h2>Contact</h2>
      ${staticContact()}`;
}

function staticCaseStudy(study) {
  const sections = (study.detail.sections || [])
    .map((section) => {
      const text = (section.blocks || [])
        .filter((block) => block.type === 'text' && block.text)
        .map((block) => `<p>${escapeHtml(block.text)}</p>`)
        .join('');
      return `<h2>${escapeHtml(section.heading)}</h2>${text}`;
    })
    .join('');
  return `<p class="eyebrow">Case study · ${escapeHtml(facts.name)}</p>
      <h1>${escapeHtml(study.detail.headline)}</h1>
      <p class="lede">${escapeHtml(study.detail.summary || study.description)}</p>
      ${sections}`;
}

function staticBody(meta) {
  const study = caseStudies.find((s) => meta.path === `/case-studies/${s.slug}`);
  let inner;
  if (meta.path === '/') {
    inner = staticHome();
  } else if (study) {
    inner = staticCaseStudy(study);
  } else {
    // One heading per page: the part of the page title before the first " | ".
    const heading = meta.title.split(' | ')[0];
    inner = `<p class="eyebrow">${escapeHtml(facts.name)} · ${escapeHtml(facts.headline)}</p>
      <h1>${escapeHtml(heading)}</h1>
      <p class="lede">${escapeHtml(meta.description)}</p>
      ${staticContact()}`;
  }
  const home = meta.path === '/' ? '' : `<p><a href="/">${escapeHtml(facts.name)}, home</a></p>`;
  return `${STATIC_STYLE}<div class="static-page"><main>
      ${inner}
      ${home}
    </main></div>`;
}

async function prerender() {
  console.log('🚀 Generating static HTML route files for production deploy...');

  try {
    const mainHtmlPath = path.join(DIST_DIR, 'index.html');
    const baseHtml = await fs.readFile(mainHtmlPath, 'utf-8');
    const routes = [SEO.home, SEO.notFound, SEO.about, SEO.projects, SEO.caseStudies, ...getAllCaseStudySeo()];

    for (const meta of routes) {
      const withSeo = injectRouteSeo(baseHtml, meta);
      if (!withSeo.includes(ROOT_EMPTY)) throw new Error('index.html has no empty #root to fill');
      const html = withSeo.replace(ROOT_EMPTY, `<div id="root">${staticBody(meta)}</div>`);

      let targetFile;
      if (meta.path === '/') {
        targetFile = mainHtmlPath;
      } else if (meta.path === '/404') {
        targetFile = path.join(DIST_DIR, '404.html');
      } else {
        const routeDir = path.join(DIST_DIR, meta.path.slice(1));
        await fs.mkdir(routeDir, { recursive: true });
        targetFile = path.join(routeDir, 'index.html');
      }

      await fs.writeFile(targetFile, html, 'utf-8');
      console.log(`   ✅ Static route generated: ${meta.path} -> ${path.relative(DIST_DIR, targetFile)}`);
    }

    console.log('✨ All static HTML route files created successfully!');
  } catch (err) {
    console.error('❌ Error during static route generation:', err.message);
    process.exitCode = 1;
  }
}

prerender();
