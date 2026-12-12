import { cpSync, copyFileSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

rmSync(resolve(root, 'build'), { recursive: true, force: true })
cpSync(resolve(root, 'dist/build'), resolve(root, 'build'), { recursive: true })
rmSync(resolve(root, 'assets'), { recursive: true, force: true })
cpSync(resolve(root, 'dist/assets'), resolve(root, 'assets'), { recursive: true })
copyFileSync(resolve(root, 'dist/index.html'), resolve(root, 'index.html'))

console.log('GitHub Pages files written for Day 100 Hotpress.')
