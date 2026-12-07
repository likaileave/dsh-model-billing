import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

import { __test } from '../host.js'

const {
  applySavedOrder,
  authorityOf,
  catalogPricing,
  computeSessionUsage,
  deepseekBuiltinPricing,
  deepseekPeakAt,
  deepseekPricingAt,
  loadState,
  normalizeDisplay,
  normalizeState,
  normalizeUsage,
  publicPricing,
  resolveRoutePricing,
  saveOrderAndPrices,
  trustedAuthority,
  validRoute,
  webToolBilling,
} = __test

const key = (provider, model) => `${provider}\u0000${model}`

const qwenPricing = {
  cacheHit: 0.5,
  cacheMiss: 2,
  output: 8,
}

function assistant(turn, step, seq, provider, model, usage, time = 1_790_000_000_000) {
  return {
    type: 'assistant/message',
    seq,
    time,
    data: {
      turn,
      step,
      message: { role: 'assistant', source: { kind: 'model', provider, model } },
      stream: [],
      usage,
    },
  }
}

test('normalizes an empty or partial state without inventing prices', () => {
  const state = normalizeState({
    order: [
      { provider: 'qwen', model: 'flash' },
      { provider: 'qwen', model: 'flash' },
      { provider: '', model: 'bad' },
    ],
    pricing: {
      [key('qwen', 'flash')]: {
        cacheHit: '0.5',
        cacheMiss: 2,
        output: -1,
      },
    },
  })
  assert.equal(state.order.length, 1)
  const pricing = publicPricing(state.pricing[key('qwen', 'flash')])
  assert.equal(pricing.cacheHit, 0.5)
  assert.equal(pricing.cacheMiss, 2)
  assert.equal(pricing.output, null)
})

test('migrates the old nested base price block', () => {
  const pricing = publicPricing({ base: { cacheHit: 0.5, cacheMiss: 2, output: 8 }, peak: { cacheHit: 9 } })
  assert.deepEqual(pricing, { cacheHit: 0.5, cacheMiss: 2, output: 8 })
})

test('hardcodes the official DeepSeek peak and off-peak prices', () => {
  const flash = deepseekBuiltinPricing('deepseek-account', 'deepseek-flash')
  assert.deepEqual(flash.peak, { cacheHit: 0.04, cacheMiss: 2, output: 8 })
  assert.deepEqual(flash.offPeak, { cacheHit: 0.02, cacheMiss: 1, output: 4 })
  const pro = deepseekBuiltinPricing('deepseek-account', 'deepseek-v4-pro')
  assert.deepEqual(pro.peak, { cacheHit: 0.3, cacheMiss: 9, output: 27 })
  assert.deepEqual(pro.offPeak, { cacheHit: 0.15, cacheMiss: 4.5, output: 13.5 })
  assert.equal(deepseekBuiltinPricing('qwen', 'qwen3.8-flash'), null)
  // Every route also carries the built-in tables so the settings page can offer them.
  const shown = catalogPricing('qwen', 'qwen3.8-flash', qwenPricing)
  assert.deepEqual(
    { cacheHit: shown.cacheHit, cacheMiss: shown.cacheMiss, output: shown.output, source: shown.source },
    { ...qwenPricing, source: 'user' },
  )
  assert.equal(shown.tables['deepseek-flash'].label, 'DeepSeek V4.1 Flash')
  assert.equal(shown.tables['deepseek-v4-pro'].label, 'DeepSeek V4 Pro')
  assert.equal(shown.tables['deepseek-flash'].peak.cacheMiss, 2)
  assert.equal(shown.tables['deepseek-v4-pro'].peak.cacheMiss, 9)
})

test('prices DeepSeek by Beijing peak, lunch, weekend and holiday windows', () => {
  const peak = Date.parse('2026-10-19T02:00:00Z') // Monday 10:00 Beijing
  const lunch = Date.parse('2026-10-19T04:30:00Z') // Monday 12:30 Beijing
  const weekend = Date.parse('2026-10-18T02:00:00Z') // Sunday 10:00 Beijing
  const holiday = Date.parse('2026-10-01T02:00:00Z') // National Day 10:00 Beijing
  assert.equal(deepseekPeakAt(peak), true)
  assert.equal(deepseekPeakAt(lunch), false)
  assert.equal(deepseekPeakAt(weekend), false)
  assert.equal(deepseekPeakAt(holiday), false)
  assert.equal(deepseekPricingAt('deepseek-flash', peak).cacheMiss, 2)
  assert.equal(deepseekPricingAt('deepseek-flash', weekend).cacheMiss, 1)
})

test('bills cache hit, cache miss, output and DeepSeek built-in prices for a turn', () => {
  const pricing = new Map([[key('qwen', 'qwen3.8-flash'), qwenPricing]])
  const names = new Map([[key('qwen', 'qwen3.8-flash'), '百炼 / Qwen3.8 Flash']])
  const events = [
    { type: 'turn/start', seq: 1, time: 1_000, data: { turn: 1 } },
    { type: 'user/message', seq: 2, time: 1_002, data: { id: 'u1', role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: '第一轮的问题' }] } },
    { type: 'request/header', seq: 3, time: 1_003, data: { header: { config: { provider: 'qwen', model: 'qwen3.8-flash' } }, reason: 'initial' } },
    assistant(1, 1, 3, 'qwen', 'qwen3.8-flash', {
      inputTokens: 1_000_000,
      cacheReadTokens: 2_000_000,
      cacheWriteTokens: 100_000,
      outputTokens: 500_000,
      totalTokens: 3_600_000,
    }, 1_100),
    assistant(1, 2, 4, 'deepseek-account', 'deepseek-flash', {
      inputTokens: 1_000_000,
      cacheReadTokens: 1_000_000,
      outputTokens: 1_000_000,
      totalTokens: 3_000_000,
    }, 1_200),
    { type: 'turn/end', seq: 5, time: 1_300, data: { turn: 1, reason: { kind: 'completed' } } },
    { type: 'turn/start', seq: 6, time: 2_000, data: { turn: 2 } },
    assistant(2, 1, 7, 'qwen', 'qwen3.8-max', {
      inputTokens: 10_000,
      outputTokens: 5_000,
      totalTokens: 15_000,
    }, 2_100),
    { type: 'turn/end', seq: 8, time: 2_200, data: { turn: 2, reason: { kind: 'completed' } } },
  ]
  const result = computeSessionUsage(events, pricing, names)
  assert.equal(result.turns.length, 2)
  // Qwen: 2M cache-read * 0.5 + 1.1M miss * 2 + 0.5M output * 8 = 1 + 2.2 + 4 = 7.2
  // DeepSeek flash at 08:00 Beijing (off-peak): 1M hit * 0.02 + 1M miss * 1 + 1M out * 4 = 5.02
  assert.ok(Math.abs(result.turns[0].cost - 12.22) < 1e-9)
  assert.equal(result.turns[0].costKnown, true)
  assert.equal(result.turns[0].chargeableAttempts, 2)
  assert.equal(result.turns[0].hasBillable, true)
  assert.equal(result.turns[0].preview, '第一轮的问题')
  assert.equal(result.turns[0].models.find((model) => model.isDeepSeek).cost, 5.02)
  assert.equal(result.turns[0].models.length, 2)
  assert.deepEqual(
    result.turns[0].models.map((model) => model.name).sort(),
    ['deepseek-account / deepseek-flash', '百炼 / Qwen3.8 Flash'].sort(),
  )
  assert.deepEqual(result.turns[1].models.map((model) => model.name), ['qwen / qwen3.8-max'])
  assert.equal(result.turns[1].costKnown, false)
  assert.equal(result.turns[1].unpricedAttempts, 1)
  assert.ok(Math.abs(result.totals.cost - 12.22) < 1e-9)
  assert.equal(result.totals.partial, true)
  assert.equal(result.totals.hasBillable, true)
  assert.equal(result.totals.cacheReadTokens, 3_000_000)
  assert.equal(result.totals.promptTokens, 5_110_000)
  assert.equal(result.byModel.length, 3)
})

test('normalizes provider usage and flags contradictory totals as partial', () => {
  assert.deepEqual(normalizeUsage({ inputTokens: 10, outputTokens: 5, cacheReadTokens: 2, cacheWriteTokens: 1, totalTokens: 18 }), {
    uncachedInputTokens: 10,
    outputTokens: 5,
    cacheReadTokens: 2,
    cacheWriteTokens: 1,
  })
  // A total that disagrees with the three buckets keeps those buckets and marks the
  // row partial rather than dropping it, so the session is never under-reported.
  assert.deepEqual(normalizeUsage({ inputTokens: 10, outputTokens: 5, cacheReadTokens: 2, cacheWriteTokens: 1, totalTokens: 99 }), {
    uncachedInputTokens: 10,
    outputTokens: 5,
    cacheReadTokens: 2,
    cacheWriteTokens: 1,
    partial: true,
  })
  assert.equal(normalizeUsage({ inputTokens: 10, outputTokens: 5, reasoningTokens: 6 }), undefined)
})

test('keeps saved model order and appends newly configured models', () => {
  const rows = [
    { provider: 'zai', model: 'glm-5.3', name: 'GLM-5.3' },
    { provider: 'qwen', model: 'qwen3.8-flash', name: 'Qwen3.8 Flash' },
    { provider: 'xiaomi', model: 'mimo-v2.6-pro', name: 'MiMo-V2.6-Pro' },
  ]
  const ordered = applySavedOrder(rows, {
    order: [
      { provider: 'xiaomi', model: 'mimo-v2.6-pro' },
      { provider: 'qwen', model: 'qwen3.8-flash' },
    ],
  })
  assert.deepEqual(ordered.map((row) => row.model), ['mimo-v2.6-pro', 'qwen3.8-flash', 'glm-5.3'])
})

test('validates route pairs used as durable keys', () => {
  assert.equal(validRoute('qwen', 'qwen3.8-flash'), true)
  assert.equal(validRoute('qwen', ''), false)
  assert.equal(validRoute('qwen', 'bad\nid'), false)
  assert.equal(validRoute('qwen', 'x'.repeat(201)), false)
})

test('normalizes turn-tail display settings and drops unknown values', () => {
  assert.deepEqual(normalizeDisplay(undefined), {
    showTurnTail: true,
    showDock: true,
    showModels: true,
    showProvider: false,
    showCost: true,
    showTokens: false,
    showCacheHit: false,
    showLabels: true,
    showUnpricedNotice: true,
    takeoverPicker: true,
    fontSize: 'normal',
    density: 'comfortable',
    fontWeight: 'normal',
    positionMode: 'after',
  })
  assert.deepEqual(normalizeDisplay({
    showTurnTail: false,
    showDock: false,
    showModels: false,
    showProvider: true,
    showTokens: 'yes',
    showCacheHit: true,
    takeoverPicker: false,
    fontSize: 'huge',
    density: 'compact',
    fontWeight: 'bold',
    extra: 'ignored',
  }), {
    showTurnTail: false,
    showDock: false,
    showModels: false,
    showProvider: true,
    showCost: true,
    showTokens: false,
    showCacheHit: true,
    showLabels: true,
    showUnpricedNotice: true,
    takeoverPicker: false,
    fontSize: 'normal',
    density: 'compact',
    fontWeight: 'bold',
    positionMode: 'after',
  })
})

test('persists order and prices atomically, retaining prices for later routes', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    await saveOrderAndPrices(ctx, {
      models: [
        { provider: 'qwen', model: 'qwen3.8-flash', pricing: qwenPricing },
        { provider: 'xiaomi', model: 'mimo-v2.6-pro', pricing: {} },
      ],
      display: {
        showModels: false,
        showProvider: true,
        showTokens: true,
        takeoverPicker: false,
        fontSize: 'large',
        density: 'compact',
        fontWeight: 'bold',
      },
    })
    const first = await loadState(ctx)
    assert.deepEqual(first.order, [
      { provider: 'qwen', model: 'qwen3.8-flash' },
      { provider: 'xiaomi', model: 'mimo-v2.6-pro' },
    ])
    assert.equal(publicPricing(first.pricing[key('qwen', 'qwen3.8-flash')]).output, 8)
    assert.equal(first.display.showModels, false)
    assert.equal(first.display.showProvider, true)
    assert.equal(first.display.showCost, true)
    assert.equal(first.display.showTokens, true)
    assert.equal(first.display.takeoverPicker, false)
    assert.equal(first.display.fontSize, 'large')
    assert.equal(first.display.density, 'compact')
    assert.equal(first.display.fontWeight, 'bold')

    await saveOrderAndPrices(ctx, {
      models: [
        { provider: 'xiaomi', model: 'mimo-v2.6-pro', pricing: {} },
      ],
    })
    const second = await loadState(ctx)
    assert.deepEqual(second.order, [{ provider: 'xiaomi', model: 'mimo-v2.6-pro' }])
    assert.equal(publicPricing(second.pricing[key('qwen', 'qwen3.8-flash')]).cacheMiss, 2)
    assert.equal(second.display.showModels, false)
    assert.equal(second.display.takeoverPicker, false)
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('a supplied price archive replaces the stored list', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    await saveOrderAndPrices(ctx, {
      models: [{ provider: 'qwen', model: 'qwen3.8-max', pricing: qwenPricing }],
      pricingArchive: [
        { provider: 'aliyun', model: 'qwen3.8-flash', pricing: qwenPricing },
        { provider: 'aliyun', model: 'qwen3.8-max', pricing: qwenPricing },
      ],
    })
    let state = await loadState(ctx)
    assert.equal(Object.keys(state.pricing).length, 3)

    // Dropping the row from the payload must delete it, not leave it to bounce back.
    await saveOrderAndPrices(ctx, {
      pricingArchive: [{ provider: 'aliyun', model: 'qwen3.8-flash', pricing: qwenPricing }],
    })
    state = await loadState(ctx)
    assert.deepEqual(Object.keys(state.pricing).sort(), [
      key('aliyun', 'qwen3.8-flash'),
      key('qwen', 'qwen3.8-max'),
    ])

    // An empty archive keeps only the configured model's own price.
    await saveOrderAndPrices(ctx, { pricingArchive: [] })
    state = await loadState(ctx)
    assert.deepEqual(Object.keys(state.pricing), [key('qwen', 'qwen3.8-max')])
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('keeps hidden models configured and flags them in the envelope', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    const envelope = await saveOrderAndPrices(ctx, {
      models: [
        { provider: 'qwen', model: 'qwen3.8-max', pricing: qwenPricing, hidden: true },
        { provider: 'xiaomi', model: 'mimo-v2.6-pro', pricing: {} },
      ],
    })
    assert.deepEqual(envelope.order, [
      { provider: 'qwen', model: 'qwen3.8-max', hidden: true },
      { provider: 'xiaomi', model: 'mimo-v2.6-pro' },
    ])
    const state = await loadState(ctx)
    // Hiding must not drop the price: the route is still configured.
    assert.equal(publicPricing(state.pricing[key('qwen', 'qwen3.8-max')]).output, 8)

    // An archive-only save keeps both the flag and the position.
    await saveOrderAndPrices(ctx, { pricingArchive: [] })
    const after = await loadState(ctx)
    assert.deepEqual(after.order, state.order)

    // A non-boolean flag is rejected instead of being silently coerced.
    await assert.rejects(
      () => saveOrderAndPrices(ctx, { models: [{ provider: 'qwen', model: 'qwen3.8-max', pricing: {}, hidden: 'yes' }] }),
      /hidden must be a boolean/,
    )
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('stores a per-model default reasoning effort and rejects unusable values', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    const envelope = await saveOrderAndPrices(ctx, {
      models: [
        { provider: 'qwen', model: 'qwen3.8-max', pricing: qwenPricing, effort: 'high' },
        { provider: 'xiaomi', model: 'mimo-v2.6-pro', pricing: {} },
      ],
    })
    assert.deepEqual(envelope.order, [
      { provider: 'qwen', model: 'qwen3.8-max', effort: 'high' },
      { provider: 'xiaomi', model: 'mimo-v2.6-pro' },
    ])
    assert.equal((await loadState(ctx)).order[0].effort, 'high')

    // An archive-only save must keep the configured effort.
    await saveOrderAndPrices(ctx, { pricingArchive: [] })
    assert.equal((await loadState(ctx)).order[0].effort, 'high')

    // Omitting the field on a full save clears it instead of silently keeping it.
    await saveOrderAndPrices(ctx, {
      models: [{ provider: 'qwen', model: 'qwen3.8-max', pricing: qwenPricing }],
    })
    assert.deepEqual((await loadState(ctx)).order, [{ provider: 'qwen', model: 'qwen3.8-max' }])

    await assert.rejects(
      () => saveOrderAndPrices(ctx, { models: [{ provider: 'qwen', model: 'qwen3.8-max', pricing: {}, effort: 42 }] }),
      /effort must be a non-empty string/,
    )
    await assert.rejects(
      () => saveOrderAndPrices(ctx, { models: [{ provider: 'qwen', model: 'qwen3.8-max', pricing: {}, effort: '' }] }),
      /effort must be a non-empty string/,
    )
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('keeps historical costs after a configured model is removed', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    await saveOrderAndPrices(ctx, {
      models: [
        { provider: 'qwen', model: 'retired-model', pricing: qwenPricing },
        { provider: 'qwen', model: 'current-model', pricing: {} },
      ],
    })
    // Dropping the model from the configured order must not drop its price.
    await saveOrderAndPrices(ctx, {
      models: [{ provider: 'qwen', model: 'current-model', pricing: {} }],
    })
    const state = await loadState(ctx)
    assert.deepEqual(state.order, [{ provider: 'qwen', model: 'current-model' }])
    assert.equal(publicPricing(state.pricing[key('qwen', 'retired-model')]).cacheMiss, 2)

    // A future plugin version normalizes the same file; the price must survive.
    const roundTrip = normalizeState(JSON.parse(JSON.stringify(state)))
    assert.equal(publicPricing(roundTrip.pricing[key('qwen', 'retired-model')]).output, 8)

    const totals = computeSessionUsage(
      [assistant(1, 1, 1, 'qwen', 'retired-model', { inputTokens: 1_000_000, outputTokens: 0 })],
      new Map([[key('qwen', 'retired-model'), roundTrip.pricing[key('qwen', 'retired-model')]]]),
      new Map(),
      new Set([key('qwen', 'current-model')]),
    ).totals
    assert.equal(totals.cost, 2)
    assert.equal(totals.unpricedAttempts, 0)
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('edits historical prices without touching the configured model order', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    await saveOrderAndPrices(ctx, {
      models: [{ provider: 'qwen', model: 'current-model', pricing: qwenPricing }],
    })
    await saveOrderAndPrices(ctx, {
      pricingArchive: [{ provider: 'qwen', model: 'retired-model', pricing: qwenPricing }],
    })
    const first = await loadState(ctx)
    assert.deepEqual(first.order, [{ provider: 'qwen', model: 'current-model' }])
    assert.equal(publicPricing(first.pricing[key('qwen', 'retired-model')]).output, 8)

    await saveOrderAndPrices(ctx, {
      pricingArchive: [{ provider: 'qwen', model: 'retired-model', pricing: {} }],
    })
    const second = await loadState(ctx)
    assert.equal(second.pricing[key('qwen', 'retired-model')], undefined)
    assert.equal(publicPricing(second.pricing[key('qwen', 'current-model')]).output, 8)
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('keeps saved prices for a DeepSeek route that has no built-in rate', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    const saved = { cacheHit: 0.5, cacheMiss: 2, output: 8 }
    await saveOrderAndPrices(ctx, {
      models: [{ provider: 'deepseek-account', model: 'deepseek-reasoner', pricing: saved }],
    })
    // The price must survive the round trip instead of being silently dropped.
    const state = await loadState(ctx)
    assert.deepEqual(publicPricing(state.pricing[key('deepseek-account', 'deepseek-reasoner')]), saved)

    // And billing must use it, not the built-in Flash table.
    const priced = new Map([[key('deepseek-account', 'deepseek-reasoner'), state.pricing[key('deepseek-account', 'deepseek-reasoner')]]])
    const usage = { inputTokens: 1_000_000, outputTokens: 0 }
    const totals = computeSessionUsage(
      [assistant(1, 1, 1, 'deepseek-account', 'deepseek-reasoner', usage)],
      priced,
    ).totals
    assert.equal(totals.cost, 2)
    assert.equal(totals.unpricedAttempts, 0)
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('lets a user price override the official DeepSeek built-in table', async () => {
  const priced = new Map([[key('deepseek-account', 'deepseek-flash'), { cacheHit: 9, cacheMiss: 99, output: 999 }]])
  const usage = { inputTokens: 1_000_000, outputTokens: 0 }
  // 2026-10-26T02:00:00Z is Beijing 10:00 Monday — peak, where the built-in cacheMiss is 2.
  const peak = Date.parse('2026-10-26T02:00:00Z')
  const totals = computeSessionUsage(
    [assistant(1, 1, 1, 'deepseek-account', 'deepseek-flash', usage, peak)],
    priced,
  ).totals
  // The saved 99 wins over the built-in 2, so the override is what gets billed.
  assert.equal(totals.cost, 99)
  assert.equal(totals.unpricedAttempts, 0)
  // The catalog still carries the official table so the UI can restore it.
  const shown = catalogPricing('deepseek-account', 'deepseek-flash', { cacheHit: 9, cacheMiss: 99, output: 999 })
  assert.equal(shown.source, 'user')
  assert.equal(shown.official.peak.cacheMiss, 2)
})

test('bills a model from another provider at the DeepSeek Flash table', async () => {
  // 2026-10-26T02:00:00Z is Beijing 10:00 Monday — peak, where flash cacheMiss is 2.
  const peak = Date.parse('2026-10-26T02:00:00Z')
  const flash = { mode: 'deepseek-flash' }
  const resolved = resolveRoutePricing('baidu', 'deepseek-v4.1-flash-1017', flash, peak)
  assert.equal(resolved.kind, 'builtin')
  assert.equal(resolved.table, 'deepseek-flash')
  assert.equal(resolved.prices.cacheMiss, 2)

  // The same route after Beijing lunch is off-peak, so the numbers follow the clock.
  const offPeak = Date.parse('2026-10-26T05:00:00Z')
  assert.equal(resolveRoutePricing('baidu', 'deepseek-v4.1-flash-1017', flash, offPeak).prices.cacheMiss, 1)

  const shown = catalogPricing('baidu', 'deepseek-v4.1-flash-1017', flash)
  assert.equal(shown.builtin, true)
  assert.equal(shown.mode, 'deepseek-flash')
  assert.equal(shown.label, 'DeepSeek V4.1 Flash')
  // Every row carries both tables, so the select needs no round trip.
  assert.equal(shown.tables['deepseek-v4-pro'].peak.cacheMiss, 9)

  // An unpriced model can still preview the tables without picking one.
  const preview = catalogPricing('xiaomi', 'mimo-v2.6-flash', { cacheHit: 0.02, cacheMiss: 1, output: 2 })
  assert.equal(preview.tables['deepseek-flash'].peak.cacheMiss, 2)
  assert.equal(preview.source, 'user')

  // Billing uses the selected table: 1M peak cache-miss tokens cost the flash rate.
  const opted = new Map([[key('baidu', 'deepseek-v4.1-flash-1017'), flash]])
  const totals = computeSessionUsage(
    [assistant(1, 1, 1, 'baidu', 'deepseek-v4.1-flash-1017', { inputTokens: 1_000_000, outputTokens: 0 }, peak)],
    opted,
  ).totals
  assert.equal(totals.cost, 2)
  assert.equal(totals.unpricedAttempts, 0)
})

test('bills a model from another provider at the DeepSeek V4 Pro table', () => {
  const peak = Date.parse('2026-10-26T02:00:00Z')
  const pro = { mode: 'deepseek-v4-pro' }
  const resolved = resolveRoutePricing('baidu', 'deepseek-v4.1-flash-1017', pro, peak)
  assert.equal(resolved.kind, 'builtin')
  assert.equal(resolved.table, 'deepseek-v4-pro')
  // Pro peak cacheMiss is 9, not the flash table's 2.
  assert.equal(resolved.prices.cacheMiss, 9)
  const offPeak = Date.parse('2026-10-26T05:00:00Z')
  assert.equal(resolveRoutePricing('baidu', 'deepseek-v4.1-flash-1017', pro, offPeak).prices.cacheMiss, 4.5)

  const totals = computeSessionUsage(
    [assistant(1, 1, 1, 'baidu', 'deepseek-v4.1-flash-1017', { inputTokens: 1_000_000, outputTokens: 0 }, peak)],
    new Map([[key('baidu', 'deepseek-v4.1-flash-1017'), pro]]),
  ).totals
  assert.equal(totals.cost, 9)
})

test('counts usage for a Coding Plan model without charging for it', () => {
  const peak = Date.parse('2026-10-26T02:00:00Z')
  const coding = { mode: 'coding-plan' }
  const resolved = resolveRoutePricing('baidu', 'deepseek-v4.1-flash-1017', coding, peak)
  assert.equal(resolved.kind, 'coding')
  assert.equal(resolved.complete, true)
  assert.equal(resolved.prices.cacheMiss, 0)

  const usage = computeSessionUsage(
    [assistant(1, 1, 1, 'baidu', 'deepseek-v4.1-flash-1017', { inputTokens: 1_000_000, outputTokens: 500 }, peak)],
    new Map([[key('baidu', 'deepseek-v4.1-flash-1017'), coding]]),
  ).totals
  // Free is not unpriced: the tokens still count, the money is a known zero.
  assert.equal(usage.cost, 0)
  assert.equal(usage.costKnown, true)
  assert.equal(usage.unpricedAttempts, 0)
  assert.equal(usage.uncachedInputTokens + usage.cacheReadTokens, 1_000_000)
  assert.equal(usage.outputTokens, 500)

  const shown = catalogPricing('baidu', 'deepseek-v4.1-flash-1017', coding)
  assert.equal(shown.mode, 'coding-plan')
  assert.equal(shown.codingPlan, true)
  assert.equal(shown.builtin, undefined)
})

test('migrates the legacy builtin flag into an explicit price mode', () => {
  // Old saves stored "official table" as a flag. DeepSeek's own routes meant the
  // model's own table; another provider meant the Flash table.
  const migrated = normalizeState({
    order: [],
    pricing: {
      [key('deepseek-account', 'deepseek-flash')]: { cacheHit: null, cacheMiss: null, output: null, builtin: true },
      [key('deepseek-account', 'deepseek-v4-pro')]: { cacheHit: null, cacheMiss: null, output: null, builtin: true },
      [key('baidu', 'deepseek-v4.1-flash-1017')]: { cacheHit: null, cacheMiss: null, output: null, builtin: true },
      [key('xiaomi', 'mimo-v2.6-flash')]: { cacheHit: 0.02, cacheMiss: 1, output: 2 },
    },
  })
  assert.equal(publicPricing(migrated.pricing[key('deepseek-account', 'deepseek-flash')]).mode, 'deepseek-flash')
  assert.equal(publicPricing(migrated.pricing[key('deepseek-account', 'deepseek-v4-pro')]).mode, 'deepseek-v4-pro')
  assert.equal(publicPricing(migrated.pricing[key('baidu', 'deepseek-v4.1-flash-1017')]).mode, 'deepseek-flash')
  // A plain custom price set stays custom: no mode is invented for it.
  assert.equal(publicPricing(migrated.pricing[key('xiaomi', 'mimo-v2.6-flash')]).mode, undefined)
  assert.equal(publicPricing(migrated.pricing[key('xiaomi', 'mimo-v2.6-flash')]).cacheMiss, 1)
})

test('keeps the selected table across a save and a reload', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    await saveOrderAndPrices(ctx, {
      models: [{ provider: 'baidu', model: 'deepseek-v4.1-flash-1017', pricing: { mode: 'deepseek-flash' } }],
    })
    const state = await loadState(ctx)
    const stored = publicPricing(state.pricing[key('baidu', 'deepseek-v4.1-flash-1017')])
    assert.equal(stored.mode, 'deepseek-flash')
    // Reloading the state file must not turn the mode back into three blanks.
    const normalized = normalizeState(state)
    assert.equal(publicPricing(normalized.pricing[key('baidu', 'deepseek-v4.1-flash-1017')]).mode, 'deepseek-flash')
    const card = catalogPricing('baidu', 'deepseek-v4.1-flash-1017', normalized.pricing[key('baidu', 'deepseek-v4.1-flash-1017')])
    assert.equal(card.mode, 'deepseek-flash')
    assert.equal(card.builtin, true)
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('remembers custom prices when a route switches to a built-in table', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    const route = { provider: 'baidu', model: 'deepseek-v4.1-flash-1017' }
    await saveOrderAndPrices(ctx, {
      models: [{ ...route, pricing: { cacheHit: 0.02, cacheMiss: 1, output: 2 } }],
    })
    await saveOrderAndPrices(ctx, {
      models: [{ ...route, pricing: { mode: 'deepseek-v4-pro' } }],
    })
    const state = await loadState(ctx)
    const stored = publicPricing(state.pricing[key('baidu', 'deepseek-v4.1-flash-1017')])
    assert.equal(stored.mode, 'deepseek-v4-pro')
    // The old numbers ride along, so "custom prices" returns them prefilled.
    assert.equal(stored.cacheMiss, 1)
    assert.equal(catalogPricing('baidu', 'deepseek-v4.1-flash-1017', stored).mode, 'deepseek-v4-pro')
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('an explicit table wins even on DeepSeek routes, and no mode keeps the model table', () => {
  const peak = Date.parse('2026-10-26T02:00:00Z')
  // deepseek-v4-pro peak cacheMiss is 9; the flash table would say 2.
  const explicit = resolveRoutePricing('deepseek-account', 'deepseek-v4-pro', { mode: 'deepseek-flash' }, peak)
  assert.equal(explicit.kind, 'builtin')
  assert.equal(explicit.table, 'deepseek-flash')
  assert.equal(explicit.prices.cacheMiss, 2)

  // With no mode picked, the route keeps the table its own model ships with.
  const own = resolveRoutePricing('deepseek-account', 'deepseek-v4-pro', {}, peak)
  assert.equal(own.table, undefined)
  assert.equal(own.prices.cacheMiss, 9)
})

test('rejects an unknown pricing.mode', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    await assert.rejects(
      saveOrderAndPrices(ctx, {
        models: [{ provider: 'baidu', model: 'deepseek-v4.1-flash-1017', pricing: { mode: 'cheap' } }],
      }),
      /pricing\.mode must be one of/,
    )
    await assert.rejects(
      saveOrderAndPrices(ctx, {
        pricingArchive: [{ provider: 'baidu', model: 'deepseek-v4.1-flash-1017', pricing: { mode: 42 } }],
      }),
      /pricing\.mode must be one of/,
    )
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('keeps a built-in mode in the price book instead of deleting it as blank', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-model-billing-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const ctx = { logger: { warn() {} } }
  try {
    const entry = { provider: 'baidu', model: 'deepseek-v4.1-flash-1017', pricing: { mode: 'coding-plan' } }
    await saveOrderAndPrices(ctx, { pricingArchive: [entry] })
    // Saving the archive again with the same row must not drop it.
    await saveOrderAndPrices(ctx, { pricingArchive: [entry] })
    const state = await loadState(ctx)
    const stored = state.pricing[key('baidu', 'deepseek-v4.1-flash-1017')]
    assert.equal(publicPricing(stored).mode, 'coding-plan')
    // Three genuinely blank fields still mean "remove".
    await saveOrderAndPrices(ctx, {
      pricingArchive: [{ provider: 'baidu', model: 'deepseek-v4.1-flash-1017', pricing: {} }],
    })
    const after = await loadState(ctx)
    assert.equal(after.pricing[key('baidu', 'deepseek-v4.1-flash-1017')], undefined)
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { recursive: true, force: true })
  }
})

test('trusts loopback and the address the socket actually listens on', () => {
  const request = (host, localAddress, localPort) => ({ headers: { host }, socket: { localAddress, localPort } })
  // Loopback keeps working without any socket information.
  assert.equal(trustedAuthority({ headers: { host: '127.0.0.1:3233' } }, '127.0.0.1:3233'), true)
  assert.equal(trustedAuthority({ headers: { host: 'localhost:3233' } }, 'localhost:3233'), true)
  // A LAN address is trusted only when it matches the connection's local address.
  assert.equal(trustedAuthority(request('192.168.1.9:3233', '192.168.1.9', 3233), '192.168.1.9:3233'), true)
  assert.equal(trustedAuthority(request('192.168.1.9:3233', '192.168.1.10', 3233), '192.168.1.9:3233'), false)
  // A forged Host header on a loopback connection is still rejected.
  assert.equal(trustedAuthority(request('evil.example:3233', '127.0.0.1', 3233), 'evil.example:3233'), false)
  // IPv6 authorities are bracketed the way HTTP spells them.
  assert.equal(authorityOf('::1', 3233), '[::1]:3233')
  assert.equal(authorityOf('192.168.1.9', 3233), '192.168.1.9:3233')
  assert.equal(trustedAuthority(request('[::1]:3233', '::1', 3233), '[::1]:3233'), true)
})

test('separates configured and historical unpriced routes', () => {
  const events = [
    assistant(1, 1, 1, 'qwen', 'retired-model', { inputTokens: 1_000_000, outputTokens: 0 }),
  ]
  const usage = computeSessionUsage(events, new Map(), new Map(), new Set([key('qwen', 'current-model')]))
  assert.equal(usage.totals.unpricedCurrentAttempts, 0)
  assert.equal(usage.totals.unpricedHistoricalAttempts, 1)
  assert.equal(usage.unpricedRoutes.length, 1)
  assert.equal(usage.unpricedRoutes[0].provider, 'qwen')
  assert.equal(usage.unpricedRoutes[0].model, 'retired-model')
  assert.equal(usage.unpricedRoutes[0].attempts, 1)
  assert.equal(usage.unpricedRoutes[0].currentOrder, false)

  const current = computeSessionUsage(events, new Map(), new Map(), new Set([key('qwen', 'retired-model')]))
  assert.equal(current.totals.unpricedCurrentAttempts, 1)
  assert.equal(current.totals.unpricedHistoricalAttempts, 0)
  assert.equal(current.unpricedRoutes[0].currentOrder, true)
})

test('charges DeepSeek web search once per successful tool call', () => {
  const start = Date.parse('2026-11-01T00:00:00+08:00')
  const call = (turn, callId, name, time) => ({
    type: 'tool/call',
    seq: 1,
    time,
    data: { turn, step: 1, callId, name, arguments: '{"queries":["x"]}' },
  })
  const result = (turn, callId, time, meta, isError = false) => ({
    type: 'tool/result',
    seq: 2,
    time,
    data: {
      turn,
      step: 1,
      message: { toolCallId: callId, content: [{ type: 'text', text: 'ok' }], isError },
      meta,
    },
  })
  const billing = { search: 0.005, fetch: 0.005, start }

  const priced = computeSessionUsage([
    call(1, 'c1', 'web_search', start + 1_000),
    result(1, 'c1', start + 2_000, { sources: [{ url: 'https://example.com' }] }),
  ], new Map(), new Map(), null, billing)
  assert.equal(priced.totals.webSearchCalls, 1)
  assert.equal(priced.totals.webSearchBilled, 1)
  assert.equal(priced.totals.toolCost, 0.005)
  assert.equal(priced.totals.cost, 0.005)

  // Empty search results are not billed, and a call before the start time is free.
  const empty = computeSessionUsage([
    call(1, 'c2', 'web_search', start + 1_000),
    result(1, 'c2', start + 2_000, { sources: [] }),
  ], new Map(), new Map(), null, billing)
  assert.equal(empty.totals.webSearchCalls, 1)
  assert.equal(empty.totals.webSearchBilled, 0)
  assert.equal(empty.totals.toolCost, 0)

  const early = computeSessionUsage([
    call(1, 'c3', 'web_search', start - 1_000),
    result(1, 'c3', start - 500, { sources: [{ url: 'https://example.com' }] }),
  ], new Map(), new Map(), null, billing)
  assert.equal(early.totals.webSearchBilled, 0)

  // A non-DeepSeek provider must never be charged by this rule.
  const free = computeSessionUsage([
    call(1, 'c4', 'web_search', start + 1_000),
    result(1, 'c4', start + 2_000, { sources: [{ url: 'https://example.com' }] }),
  ], new Map(), new Map(), null, { search: null, fetch: null, start })
  assert.equal(free.totals.webSearchCalls, 0)
  assert.equal(free.totals.toolCost, 0)

  // Fetch is charged only on a successful 200 response.
  const fetched = computeSessionUsage([
    call(1, 'c5', 'web_fetch', start + 1_000),
    result(1, 'c5', start + 2_000, { statusCode: 200 }),
  ], new Map(), new Map(), null, billing)
  assert.equal(fetched.totals.webFetchBilled, 1)
  assert.equal(fetched.totals.toolCost, 0.005)
})

test('does not charge the in-turn Messages search', () => {
  const start = Date.parse('2026-11-01T00:00:00+08:00')
  const call = (turn, callId, name, time) => ({
    type: 'tool/call',
    seq: 1,
    time,
    data: { turn, step: 1, callId, name, arguments: '{"queries":["x","y"]}' },
  })
  const result = (turn, callId, time, meta, isError = false) => ({
    type: 'tool/result',
    seq: 2,
    time,
    data: {
      turn,
      step: 1,
      message: { toolCallId: callId, content: [{ type: 'text', text: 'ok' }], isError },
      meta,
    },
  })
  // The composition this machine uses: Messages search plus local HTTP fetch.
  const billing = webToolBilling({
    get: (name) => name === 'web'
      ? { config: { searchProvider: { get: () => 'deepseek-official' }, fetchProvider: { get: () => 'http' } } }
      : undefined,
  })
  // Since 2026-11-18 12:00 Beijing the in-turn search is paid as tokens only, so a
  // Messages search must not add a per-request fee on top of the token cost.
  assert.equal(billing.search, null)
  assert.equal(billing.fetch, null)

  const priced = computeSessionUsage([
    call(1, 's1', 'web_search', start + 1_000),
    result(1, 's1', start + 2_000, { sources: [{ url: 'https://example.com' }] }),
  ], new Map(), new Map(), null, billing)
  assert.equal(priced.totals.webSearchCalls, 0)
  assert.equal(priced.totals.webSearchBilled, 0)
  assert.equal(priced.totals.toolCost, 0)

  // A search that returns no sources is not billed.
  const empty = computeSessionUsage([
    call(1, 's2', 'web_search', start + 1_000),
    result(1, 's2', start + 2_000, { sources: [] }),
  ], new Map(), new Map(), null, billing)
  assert.equal(empty.totals.webSearchBilled, 0)
  assert.equal(empty.totals.toolCost, 0)

  // Anything before the 2026-11-01 start is free.
  const early = computeSessionUsage([
    call(1, 's3', 'web_search', start - 1_000),
    result(1, 's3', start - 500, { sources: [{ url: 'https://example.com' }] }),
  ], new Map(), new Map(), null, billing)
  assert.equal(early.totals.webSearchBilled, 0)

  // The local HTTP fetch stays free even on a 200 response.
  const fetched = computeSessionUsage([
    call(1, 's4', 'web_fetch', start + 1_000),
    result(1, 's4', start + 2_000, { statusCode: 200 }),
  ], new Map(), new Map(), null, billing)
  assert.equal(fetched.totals.webFetchCalls, 0)
  assert.equal(fetched.totals.toolCost, 0)
})

test('detects only DeepSeek web providers as billable', () => {
  const ctx = (search, fetch) => ({
    get: (name) => name === 'web'
      ? { config: { searchProvider: { get: () => search }, fetchProvider: { get: () => fetch } } }
      : undefined,
  })
  // The Messages search provider runs in-turn and is paid as tokens, not per call.
  assert.equal(webToolBilling(ctx('deepseek-official', 'http')).search, null)
  assert.equal(webToolBilling(ctx('deepseek-official', 'http')).fetch, null)
  assert.equal(webToolBilling(ctx('deepseek-search-api', 'deepseek-fetch-api')).search, 0.005)
  assert.equal(webToolBilling(ctx('deepseek-search-api', 'deepseek-fetch-api')).fetch, 0.005)
  assert.equal(webToolBilling(ctx('ddg', 'fs-quality-fetch')).search, null)
  assert.equal(webToolBilling({}).search, null)
})

test('counts in-turn searches without inventing a price for them', () => {
  const usage = { inputTokens: 1_000_000, outputTokens: 0 }
  // 2026-10-26T02:00:00Z is Beijing 10:00 Monday — peak, cacheMiss 2 for deepseek-flash.
  const peak = Date.parse('2026-10-26T02:00:00Z')
  const request = (turn, seq, time) => ({
    type: 'web/deepseek-search-llm-request',
    seq,
    time,
    data: { endpoint: '/chat/completions', apiVersion: 'v1', body: { model: 'deepseek-flash' } },
  })
  // The per-turn count rides on the turn that is open when the request lands, so the
  // fixture has to open turns explicitly instead of relying on assistant messages.
  const start = (turn, seq, time) => ({ type: 'turn/start', seq, time, data: { turn } })
  const priced = computeSessionUsage([
    start(1, 1, peak),
    assistant(1, 1, 2, 'deepseek-account', 'deepseek-flash', usage, peak),
    request(1, 3, peak + 1_000),
    request(1, 4, peak + 2_000),
    start(2, 5, peak),
    assistant(2, 1, 6, 'deepseek-account', 'deepseek-flash', usage, peak),
  ], new Map(), new Map(), null, { search: null, fetch: null, start: 0 })

  assert.equal(priced.totals.inTurnSearches, 2)
  // The auxiliary request carries no usage, so it must not move money or the tool counters.
  assert.equal(priced.totals.toolCost, 0)
  assert.equal(priced.totals.webSearchCalls, 0)
  assert.equal(priced.totals.cost, 4)
  assert.deepEqual(priced.turns.map((turn) => turn.inTurnSearches), [2, 0])

  // A search outside any turn still shows up in the session total.
  const outside = computeSessionUsage([request(9, 2, peak + 5_000)], new Map())
  assert.equal(outside.totals.inTurnSearches, 1)
  assert.equal(outside.turns.length, 0)
})

test('keeps the whole first message for the tooltip while the cell stays short', () => {
  const long = `${'A'.repeat(40)}   ${'B'.repeat(10)}`
  const events = [
    { type: 'turn/start', seq: 1, time: 1_000, data: { turn: 1 } },
    { type: 'user/message', seq: 2, time: 1_002, data: { id: 'u1', role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: long }] } },
    assistant(1, 1, 3, 'deepseek-account', 'deepseek-flash', { inputTokens: 10, outputTokens: 5, totalTokens: 15 }, 1_100),
    { type: 'turn/end', seq: 4, time: 1_300, data: { turn: 1, reason: { kind: 'completed' } } },
  ]
  const result = computeSessionUsage(events, new Map(), new Map())
  const row = result.turns[0]
  assert.equal(row.preview, `${'A'.repeat(36)}…`)
  assert.equal(row.prompt, `${'A'.repeat(40)} ${'B'.repeat(10)}`)
})

test('caps the tooltip prompt at 2000 characters', () => {
  const text = '字'.repeat(2_100)
  const events = [
    { type: 'turn/start', seq: 1, time: 1_000, data: { turn: 1 } },
    { type: 'user/message', seq: 2, time: 1_002, data: { id: 'u1', role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text }] } },
    assistant(1, 1, 3, 'deepseek-account', 'deepseek-flash', { inputTokens: 10, outputTokens: 5, totalTokens: 15 }, 1_100),
    { type: 'turn/end', seq: 4, time: 1_300, data: { turn: 1, reason: { kind: 'completed' } } },
  ]
  const result = computeSessionUsage(events, new Map(), new Map())
  assert.equal(result.turns[0].prompt, `${'字'.repeat(2_000)}…`)
})
