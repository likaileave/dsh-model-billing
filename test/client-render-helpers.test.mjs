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
test('DeepSeek providers hide the off level unless it is the level in effect', () => {
  const block = source.match(/const OFF_HIDDEN_PROVIDERS = new Set\([^\n]*\)\n\s*const visibleEfforts = \([\s\S]*?\n {4}\}/)
  assert.ok(block, 'visibleEfforts is declared next to the hidden-provider set')
  const build = new Function(`${block[0]}\nreturn visibleEfforts`)()
  const efforts = [{ id: 'off' }, { id: 'low' }, { id: 'high' }]
  assert.deepEqual(build(efforts, 'deepseek-account', 'low').map((effort) => effort.id), ['low', 'high'])
  assert.deepEqual(build(efforts, 'deepseek-official', 'low').map((effort) => effort.id), ['low', 'high'])
  // The stored level stays representable, the way the native picker keeps it.
  assert.deepEqual(build(efforts, 'deepseek-account', 'off').map((effort) => effort.id), ['off', 'low', 'high'])
  // Other providers keep their own list untouched.
  assert.deepEqual(build(efforts, 'baidu', 'low').map((effort) => effort.id), ['off', 'low', 'high'])
  assert.deepEqual(build(undefined, 'deepseek-account', 'low'), [])
})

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

// Every model offers the same four price sources: three typed numbers, the two
// built-in DeepSeek tables, and the zero-cost Coding Plan. A route must be able to
// pick one without retyping the official numbers, and the select must ship with
// every card so switching modes needs no round trip.
test('the price source select offers all four modes on every model card', () => {
  assert.match(source, /const PRICE_MODE_IDS = \['deepseek-flash', 'deepseek-v4-pro', 'coding-plan'\]/)
  for (const [value, key] of [
    ['', 'priceModeCustom'],
    ['deepseek-flash', 'priceModeFlash'],
    ['deepseek-v4-pro', 'priceModePro'],
    ['coding-plan', 'priceModeCoding'],
  ]) {
    assert.match(source, new RegExp(`h\\('option', \\{ value: '${value}' \\}, translate\\('${key}'\\)\\)`), `${key} option is rendered`)
  }
  // Saving a mode stores its name, never the numbers, so a later rate change
  // reaches every route that picked it.
  assert.match(source, /payload\.push\(routeOf\(entry, \{ mode \}\)\)/)
  assert.match(source, /archivePayload\.push\(\{ provider, model, pricing: \{ mode \} \}\)/)
  assert.match(source, /const tables = source\.tables|\{ \.\.\.flat, mode, tables: source\.tables \}/)
})

// A primary button uses the base background colour for its text. The generic
// button hover recolours the background, which made that text dark-on-dark in
// the dark theme; the primary hover must keep its brand background instead.
test('the generic button hover does not recolour the primary button', () => {
  assert.match(source, /\.mb-btn:not\(\.mb-btn-primary\):hover:not\(:disabled\)/)
  assert.doesNotMatch(source, /\.mb-btn:hover/)
})
