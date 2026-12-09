import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const submit = fileURLToPath(new URL('./submit.mjs', import.meta.url))
const catalog = fileURLToPath(new URL('./plugins.json', import.meta.url))
const base = ['--name', '测试插件', '--description', '用于验证收录 CLI 的测试条目，不会写入真实目录。', '--version', '0.1.0',
  '--author', 'Tester', '--license', 'MIT', '--repo', 'https://github.com/example/magua-submit-test',
  '--tarball', 'https://example.com/magua-submit-test.tgz', '--category', '工具', '--permission', 'files:read']

function hash() {
  return createHash('sha256').update(readFileSync(catalog)).digest('hex')
}

test('dry run prints a pending entry and leaves the catalog unchanged', () => {
  const before = hash()
  const output = execFileSync(process.execPath, [submit, '--id', 'magua-submit-dry-test', ...base], { encoding: 'utf8' })
  const entry = JSON.parse(output)
  assert.equal(entry.id, 'magua-submit-dry-test')
  assert.equal(entry.review.status, 'pending')
  assert.deepEqual(entry.permissions, ['files:read'])
  assert.deepEqual(entry.categories, ['工具'])
  assert.equal(hash(), before)
})

test('rejects a duplicate id', () => {
  assert.throws(
    () => execFileSync(process.execPath, [submit, '--id', 'magua-novel-kit', ...base], { encoding: 'utf8', stdio: 'pipe' }),
    /duplicate id: magua-novel-kit/u,
  )
})

test('--write appends the reviewed entry and validates a temporary catalog copy', () => {
  const directory = mkdtempSync(join(tmpdir(), 'magua-market-write-'))
  try {
    for (const name of ['submit.mjs', 'validate.mjs', 'plugins.json']) {
      copyFileSync(fileURLToPath(new URL(`./${name}`, import.meta.url)), join(directory, name))
    }
    const before = JSON.parse(readFileSync(join(directory, 'plugins.json'), 'utf8')).plugins.length
    execFileSync(process.execPath, [join(directory, 'submit.mjs'), '--id', 'magua-submit-write-test', ...base, '--write'], {
      encoding: 'utf8',
    })
    const document = JSON.parse(readFileSync(join(directory, 'plugins.json'), 'utf8'))
    assert.equal(document.plugins.length, before + 1)
    assert.equal(document.plugins.at(-1).id, 'magua-submit-write-test')
    assert.equal(document.plugins.at(-1).review.status, 'pending')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})
