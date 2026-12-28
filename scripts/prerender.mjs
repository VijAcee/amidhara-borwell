import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const serverDir = path.join(rootDir, 'dist-server')
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')

const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)

const routes = ['/', '/about', '/faq', '/contact']

for (const route of routes) {
  const appHtml = render(route)
  const html = template.replace('<!--app-html-->', appHtml)
  const outPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, html, 'utf-8')
  console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outPath)}`)
}

fs.rmSync(serverDir, { recursive: true, force: true })
