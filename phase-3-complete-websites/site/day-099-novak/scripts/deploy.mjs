import { cpSync, copyFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const routes = [
  'home-2', 'about', 'work', 'services', 'blog', 'contact',
  'work/aurora-beauty', 'work/monolith-studio', 'work/velvet-bloom',
  'work/rouge-atelier', 'work/solene-magazine', 'work/maison-ivy',
]

rmSync(resolve(root, 'build'), { recursive: true, force: true })
cpSync(resolve(root, 'dist/build'), resolve(root, 'build'), { recursive: true })
rmSync(resolve(root, 'assets'), { recursive: true, force: true })
cpSync(resolve(root, 'dist/assets'), resolve(root, 'assets'), { recursive: true })
copyFileSync(resolve(root, 'dist/index.html'), resolve(root, 'index.html'))
copyFileSync(resolve(root, 'dist/index.html'), resolve(root, '404.html'))
for (const route of routes) {
  const folder = resolve(root, route)
  mkdirSync(folder, { recursive: true })
  copyFileSync(resolve(root, 'dist/index.html'), resolve(folder, 'index.html'))
}
console.log(`GitHub Pages files written for ${routes.length + 1} routes.`)
