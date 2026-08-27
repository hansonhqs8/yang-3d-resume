import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptsDir = dirname(fileURLToPath(import.meta.url))
const srcDir = resolve(scriptsDir, '../src')
const webDir = resolve(scriptsDir, '..')

const readSource = (relativePath) => readFile(resolve(srcDir, relativePath), 'utf8')

test('phase 1 content structure is present', async () => {
  const [app, resume, focusPoints, works, index] = await Promise.all([
    readSource('App.tsx'),
    readSource('ui/Resume.tsx'),
    readSource('data/focusPoints.ts'),
    readSource('data/works.ts'),
    readFile(resolve(webDir, 'index.html'), 'utf8'),
  ])

  const focusList = focusPoints.match(/FOCUS_POINTS\s*=\s*\[([\s\S]*?)\]\s*as const/)?.[1] ?? ''
  assert.deepEqual(
    [...focusList.matchAll(/['"](focus-\d+)['"]/g)].map((match) => match[1]),
    ['focus-1', 'focus-2', 'focus-3', 'focus-4', 'focus-5'],
    'the five timeline focus anchors must remain in order',
  )
  assert.equal((resume.match(/\bperiod:\s*['"]/g) ?? []).length, 10, 'both language versions must contain five résumé entries')

  for (const copy of ['杨垟', 'BUSINESS · SOLUTION · AI', '把复杂需求，变成可以真正落地的解决方案。']) {
    assert.match(app, new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `HERO copy is missing: ${copy}`)
  }
  assert.match(app, /YvV1227@163\.com/, 'contact email is missing')
  assert.match(index, /<title>杨垟 \| Business · Solution · AI<\/title>/, 'browser title is not personalized')

  for (const direction of ['B端解决方案与项目交付', '独立站与增长运营', 'AI × Workflow', 'Data × Automation']) {
    assert.match(works, new RegExp(direction.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `selected-work direction is missing: ${direction}`)
  }
})
