import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'

const here = dirname(fileURLToPath(import.meta.url))
const source = readFileSync(join(here, '..', 'client.js'), 'utf8')

// A helper that declares `children` as a fixed positional parameter silently
// drops every child after the first when a caller passes several children.
// This bit the settings page once: `group(title, hint, row1, row2, ...)`
// rendered only row1 and the display options disappeared from the page.
test('render helpers never take children as a fixed positional parameter', () => {
  const offenders = []
  const pattern = /\(([^()]*\bchildren\b[^()]*)\)\s*=>/g
  let match
  while ((match = pattern.exec(source)) !== null) {
    const params = match[1].split(',').map((part) => part.trim())
    if (!params.includes('...children')) offenders.push(params.join(', '))
  }
  assert.deepEqual(offenders, [])
})

test('the settings group helper forwards every child', () => {
  const match = source.match(/const group = \(([^)]*)\) =>/)
  assert.ok(match, 'group helper is declared')
  assert.equal(match[1].trim(), 'title, description, ...children')
})

// A model added in Settings → Models changes the Host catalog without a page
// reload. The catalog used to be fetched once, so the new model only showed up
// after a DSH restart; these forwarded events are what refresh it in place.
test('the catalog refreshes when the Host announces a new model list', () => {
  const events = source.match(/const CATALOG_EVENTS = \[([\s\S]*?)\]/)
  assert.ok(events, 'CATALOG_EVENTS is declared')
  for (const event of ['llm/models-updated', 'llm/adapters-updated', 'settings/document-updated', 'credentials/record-updated']) {
    assert.ok(events[1].includes(`'${event}'`), `${event} refreshes the catalog`)
  }
  assert.match(source, /\$on\(event, scheduleCatalogRefresh\)/)
  assert.match(source, /watchCatalogEvents\(ctx\)/)
  // The forced read has to skip the Host's 60s adapter cache as well.
  assert.match(source, /requestJson\(force \? '\/model-billing\/catalog\?refresh=1' : '\/model-billing\/catalog'\)/)
})

// A refresh must not flip the store back to "loading": the picker seat unmounts
// whenever the status leaves "ready", which would flash the native picker on
// every settings save.
test('a background refresh keeps the previous catalog on screen', () => {
  assert.match(source, /const hasData = catalog\.snap\.data !== null/)
  assert.match(source, /setCatalog\(hasData \? \{ error: null \} : \{ status: 'loading', error: null \}\)/)
})
