// Only publish the game and its declared assets. Keep local research files out of dist.
import {build} from 'esbuild'
import {readFile, writeFile, mkdir, copyFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

await mkdir('dist/assets', {recursive: true})
let html = await readFile('index.html', 'utf8')
async function asset(name, bytes) {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16)
  const file = 'assets/' + hash + '-' + name
  await writeFile('dist/' + file, bytes)
  return file
}
const moduleTag = /<script type="module">([\s\S]*?)<\/script>/
const {outputFiles} = await build({
  stdin: {contents: html.match(moduleTag)[1], resolveDir: process.cwd()},
  bundle: true, minify: true, format: 'esm', target: 'es2020', write: false, legalComments: 'inline'
})
const game = await asset('game.js', outputFiles[0].contents)
html = html.replace(/<script type="importmap">.*?<\/script>/, '')
  .replace(moduleTag, '<script type="module" src="'+game+'"></script>')
// Show the same scene immediately while its full-size image is in flight.
const preview = await readFile('quad-preview.webp')
html = html.replace('url(quad-preview.webp)', 'url(data:image/webp;base64,' + preview.toString('base64') + ')')
let guide = await readFile("campus-guide.html", "utf8")
for (const source of ['node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
                      'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2','node_modules/@fontsource/yellowtail/files/yellowtail-latin-400-normal.woff2','quad.webp']) {
  const file = await asset(source.split('/').pop(), await readFile(source))
  html = html.replaceAll(source,file)
  guide = guide.replaceAll('/'+source,'/'+file)
}
await writeFile('dist/campus-guide.html',guide)
for (const file of ['robots.txt','sitemap.xml','site.webmanifest','icon.svg','icon-192.png','icon-512.png','share.jpg']) {
  await copyFile(file, 'dist/' + file)
}
const notices = await Promise.all(['three','@fontsource-variable/outfit','@fontsource/anton','@fontsource/yellowtail'].map(async name =>
  name+'\n'+await readFile('node_modules/'+name+'/LICENSE','utf8')))
await writeFile('dist/licenses.txt', notices.join('\n\n'))
await writeFile('dist/index.html',html)
