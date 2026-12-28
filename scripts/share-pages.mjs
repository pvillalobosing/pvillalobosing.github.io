// Builds one small page per project at /p/<id>/ with its own link preview
// (title, description and image for LinkedIn, Upwork, WhatsApp...).
// Link-preview robots never see what comes after "#", so the hash routes of the
// app all share one preview; these pages give each project its own, then send
// the visitor straight to the project inside the app.
// Runs automatically before `vite build`. Images live in public/og/<id>.jpg.
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs'
import projects from '../src/data/projects.js'

const SITE = 'https://pvillalobosing.github.io'
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

rmSync('public/p', { recursive: true, force: true })
for (const p of projects) {
  const title = `${p.title.en} · Pedro Villalobos`
  const desc = p.line.en
  const target = `/#/project/${p.id}`
  const image = existsSync(`public/og/${p.id}.jpg`) ? `${SITE}/og/${p.id}.jpg` : `${SITE}/og-image.png`
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    <link rel="canonical" href="${SITE}/p/${p.id}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Pedro Villalobos · Embedded Systems Engineer" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${SITE}/p/${p.id}/" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="627" />
    <meta property="og:image:alt" content="${esc(p.title.en)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)})</script>
    <style>body{background:#0a0e0d;color:#e8efec;font:16px system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0}a{color:#3ddc84}</style>
  </head>
  <body>
    <p>Opening <a href="${target}">${esc(p.title.en)}</a>…</p>
  </body>
</html>
`
  mkdirSync(`public/p/${p.id}`, { recursive: true })
  writeFileSync(`public/p/${p.id}/index.html`, html)
}
console.log(`share pages: ${projects.length} written to public/p/`)
