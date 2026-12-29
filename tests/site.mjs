import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { createApp, handler } from '../dist/server/entry.mjs'

const serve = createApp(resolve('dist/client'), handler)
const origin = 'https://test.example'
async function get(path, status = 200, options = {}) {
  const response = await serve(new Request(new URL(path, origin), options))
  assert.equal(response.status, status, (options.method ?? 'GET') + ' ' + path + ' returned ' + response.status)
  return response
}
const html = async path => (await get(path)).text()
const post = (path, data, status, headers = {}) => get(path, status, {
  method: 'POST', headers: { origin, ...headers }, body: new URLSearchParams(data),
})

// Follow every local link from the listed pages, including styles and images.
async function links(pages) {
  const visited = new Set()
  for (const path of pages) {
    const page = await html(path)
    assert.match(page, /<h1[> ]/)
    for (const [, ref] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(ref, origin + path)
      if (url.origin !== origin || visited.has(url.href)) continue
      visited.add(url.href)
      const linked = await get(url.pathname)
      if (url.hash) assert.ok((await linked.text()).includes('id="' + url.hash.slice(1) + '"'), ref)
    }
  }
  await get('/does-not-exist/', 404)
  console.log(visited.size + ' distinct local links checked')
}

await links(['/', '/work/linie/', '/work/nacht/', '/work/bank/', '/contact/', '/checked/'])
const schema = (await html('/')).match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)
assert.equal(JSON.parse(schema[1]).address.addressLocality, 'Ghent')
const path = '/contact/'
const valid = { email: 'sample-person@example.org', brief: 'A long hall bench', piece: 'seating' }
assert.equal((await post(path, valid, 303)).headers.get('location'), '/checked/')
for (const fields of [{ email: '<script>' }, { brief: '    ' }, { piece: 'custom' }, { brief: 'x'.repeat(2001) }]) {
  const response = await post(path, { ...valid, ...fields }, 422)
  assert.doesNotMatch(await response.text(), /sample-person|<script>/)
}
await post(path, [...Object.entries(valid), ['piece', 'other']], 422)
await post(path, valid, 403, { origin: 'https://other.example' })
console.log('Schema and contact form verified')
