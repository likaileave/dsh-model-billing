window.__ModuleLoader__.load({
  id: 'dsh-model-billing',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const {
      Fragment,
      useEffect,
      useId,
      useLayoutEffect,
      useMemo,
      useRef,
      useState,
      useSyncExternalStore,
    } = React

    // ---------------------------------------------------------------------
    // Locale
    // ---------------------------------------------------------------------

    const STRINGS = {
      zh: {
        nav: '模型与费用',
        title: '模型与费用',
        intro: '调整已配置模型的顺序，并填写每百万 tokens 的价格。金额根据会话日志估算所有模型；DeepSeek 使用内置峰谷价。',
        loading: '正在加载模型目录…',
        loadFailed: '模型目录加载失败',
        retry: '重试',
        modelsCount: '{count} 个模型',
        save: '保存',
        saving: '保存中…',
        saved: '已保存',
        unsaved: '有未保存的修改',
        autoSaveNote: '配置修改后会自动保存',
        orderHint: '用 ↑ / ↓ 调整顺序；顺序直接决定对话框右下角模型选择器中的排列，也用于费用估算。',
        noModels: '当前没有可用的已配置模型。',
        up: '上移',
        down: '下移',
        position: '位次',
        positionHint: '直接输入目标位次，回车或离开输入框即移动。',
        positionModeLabel: '插入方式',
        positionModeAfter: '排在填的位次之后',
        positionModeBefore: '排在填的位次',
        positionModeNote: '填 5 选「排在填的位次」→ 成为第 5 位；选「排在填的位次之后」→ 成为第 6 位。与它原来在第几位无关。',
        hide: '在选择器里隐藏',
        show: '在选择器里显示',
        hiddenTag: '已隐藏',
        hiddenHint: '隐藏只影响模型选择器，价格与费用估算照旧。',
        defaultEffort: '默认推理强度',
        defaultEffortFollow: '跟随模型默认',
        defaultEffortNote: '在模型选择器里切到该模型时自动使用该强度；不设置则由 DSH 决定。',
        defaultEffortStale: '（已失效：{id}）',
        effortAuto: 'Auto',
        defaultEffortAutoNote: 'Auto 由 dsh-thinking-levels 按工具调用历史逐轮决定档位；未安装该插件时不会出现该档位。',
        cacheHitPrice: '输入 · 缓存命中',
        cacheMissPrice: '输入 · 缓存未命中',
        outputPrice: '输出',
        perMillion: '元 / 百万 tokens',
        deepseekTag: 'DeepSeek',
        deepseekNote: '默认使用官方峰谷价；填写完整的自定义价格后，将优先按自定义价格估算。',
        priceSourceOfficial: '官方价',
        priceSourceCustom: '自定义',
        priceModeLabel: '价格来源',
        priceModeNote: '官方价用插件内置的峰谷表；Coding Plan 照常统计用量，但不算费用。切回自定义价格会保留原来的数值。',
        priceModeCustom: '自定义价格',
        priceModeFlash: 'DeepSeek V4.1 Flash 官方价',
        priceModePro: 'DeepSeek V4 Pro 官方价',
        priceModeCoding: 'Coding Plan（不计费）',
        codingPlanNote: '用量照常统计，但不计算费用。',
        codingPlanShort: 'Coding Plan · 不计费',
        customPriceNote: '三项都要填全才会产生金额；要改回官方价，把上方「价格来源」切换过去即可。',
        peak: '高峰',
        offPeak: '空闲',
        deepseekSchedule: '高峰为北京时间周一至周五 9:00–12:00、14:00–18:00（法定节假日除外）；其余时段为空闲。',
        pricePlaceholder: '未设置',
        priceUnset: '未定价',
        priceHitShort: '命中',
        priceMissShort: '未命中',
        priceOutShort: '输出',
        priceUnit: '元/M',
        invalidPrice: '价格必须是非负数字，或留空表示未设置。',
        saveFailed: '保存失败：{message}',
        formula: '估算公式：缓存命中输入 × 命中价 +（未缓存输入 + 缓存写入）× 未命中价 + 输出 × 输出价。',
        formulaNote: '价格按每百万 tokens 计。缓存写入按缓存未命中价计算；未配置价格的模型不产生金额。',
        settingsOpen: '在设置中编辑',
        costEstimate: '费用估算',
        costDetails: '输入框下方费用估算',
        close: '关闭',
        thisTurn: '本轮',
        sessionTotal: '本会话',
        cacheHit: '缓存命中率',
        tokens: '输入 / 输出',
        turn: '轮次',
        content: '内容',
        time: '时间',
        model: '使用模型',
        cost: '费用',
        byModel: '按模型',
        excludedShort: '不计入',
        partial: '部分未定价',
        partialShort: '部分未定价',
        partialNote: '有非 DeepSeek 调用尚未配置完整价格，合计只包含已定价部分。',
        showUnpricedNotice: '显示未定价提示',
        unpricedRoutes: '未定价路由',
        addPrice: '补充价格',
        priceSaved: '价格已保存',
        archiveSection: '历史价格',
        archiveHint: '已移除模型的调用仍按这里保存的价格计价，不需要把它们加回模型列表。',
        clearArchive: '全部清空',
        archiveEmpty: '暂无历史价格',
        addArchive: '添加历史价格',
        archiveProvider: '提供商',
        archiveModel: '模型',
        archiveConflict: '该路由仍在当前模型列表中，请直接编辑上方的模型价格。',
        invalidRoute: '提供商和模型都不能为空。',
        remove: '删除',
        estimateNote: '金额由会话日志中的 token 用量和缓存命中估算；DeepSeek 按事件时间使用内置峰谷价，实际账单以提供方为准。',
        webToolNote: '含 DeepSeek Search/Fetch 按次费 {amount}（搜索 {searchBilled}/{searchCalls} 次，抓取 {fetchBilled}/{fetchCalls} 次；只统计独立的 Search/Fetch API，模型回合内的联网搜索已随 token 计费，不在这里重复收）。',
        inTurnSearchNote: '模型回合内联网搜索 {count} 次：DeepSeek 按模型 token 计费，会话日志里只有该辅助请求、没有它的用量，所以这里只计次数、不计金额。',
        inTurnSearchTip: '本回合有 {count} 次模型回合内联网搜索（按 token 计费，未单独计价）',
        pageFirst: '第一页',
        pagePrev: '上一页',
        pageNext: '下一页',
        pageLast: '最后一页',
        pageInput: '页码',
        listSep: '、',
        turnCost: '费用',
        turnTokens: '本轮 Token',
        displaySection: '轮尾显示',
        displayFields: '显示项目',
        displayLook: '外观',
        modelsSection: '模型顺序与单价',
        modelsHint: '每行最左边的数字可以直接改：填入目标位次后按回车即移动（↑ / ↓ 也能微调）；价格按每百万 tokens 填写，用「价格来源」在自定义价格与内置官方价之间切换。',
        displayTurnTail: '启用轮尾显示',
        displayDock: '显示输入框下方费用估算',
        dockSection: '输入框下方费用估算',
        dockHint: '控制输入框下方的费用条与费用估算弹层。',
        displayHint: '控制每轮结束后在对话尾部显示的内容；修改后点“保存”生效。',
        displayModels: '使用模型',
        displayProvider: '模型提供商',
        displayCost: '本轮费用',
        displayTokens: 'Token 用量',
        displayCacheHit: '缓存命中率',
        displayLabels: '显示文字标签',
        displayFontSize: '字号',
        displayDensity: '间距',
        displayWeight: '字重',
        fontSizeSmall: '小',
        fontSizeNormal: '标准',
        fontSizeLarge: '大',
        densityCompact: '紧凑',
        densityComfortable: '舒适',
        weightNormal: '常规',
        weightBold: '加粗',
        pickerSection: '模型选择器',
        takeoverPicker: '接管模型选择器',
        takeoverHint: '开启后使用本插件按自定义顺序排列的模型选择器；关闭后恢复 DSH 内置选择器。',
        chooseModel: '选择模型',
        loadingModels: '加载模型…',
        searchModel: '搜索模型',
        noMatch: '没有匹配的模型',
        pickerEmpty: '暂无可用模型',
        reasoningEffort: '推理强度',
        teamLabel: '启用智能体团队协作',
        teamInfoLabel: '关于智能体团队协作',
        teamHint: '通过共享任务板协调多个智能体的分工与进度，复杂任务表现更佳，token 开销也相应更高。',
        teamOffTitle: '确认停用智能体团队协作？',
        teamOffDesc: '对话过程中停用智能体团队协作，将停止共享任务工具和团队协调指令。',
        teamOffWarn: '停用后可能影响缓存复用、增加后续 token 用量与开销，并影响当前任务的协作效果。',
        teamOffConfirmAction: '确认停用',
        teamCancel: '取消',
        teamFailed: '无法确认智能体团队协作设置已保存，请重试：{message}',
        providerDefault: '提供方默认',
        switching: '切换中…',
        pickerRetry: '重新加载',
        pickerAria: '选择模型与推理强度',
        pickerUnavailable: '模型目录尚未就绪，请刷新页面',
      },
      en: {
        nav: 'Models & Cost',
        title: 'Models & Cost',
        intro: 'Reorder configured models and enter prices per million tokens. Amounts estimate every model from the session log; DeepSeek uses its built-in peak/off-peak prices.',
        loading: 'Loading the model catalog…',
        loadFailed: 'Could not load the model catalog',
        retry: 'Retry',
        modelsCount: '{count} models',
        save: 'Save',
        saving: 'Saving…',
        saved: 'Saved',
        unsaved: 'Unsaved changes',
        autoSaveNote: 'Changes are saved automatically',
        orderHint: 'Use ↑ / ↓ to reorder. This order is used directly by the model picker at the bottom-right of the composer, and by the cost details.',
        noModels: 'No configured models are available.',
        up: 'Move up',
        down: 'Move down',
        position: 'Position',
        positionHint: 'Type a target position; Enter or leaving the field moves the model.',
        positionModeLabel: 'Insert as',
        positionModeAfter: 'After that position',
        positionModeBefore: 'At that position',
        positionModeNote: 'Enter 5 with "At that position" → it becomes 5th; with "After that position" → 6th. Where it came from does not matter.',
        hide: 'Hide from the picker',
        show: 'Show in the picker',
        hiddenTag: 'Hidden',
        hiddenHint: 'Hiding only affects the model picker; prices and estimates stay as they are.',
        defaultEffort: 'Default reasoning effort',
        defaultEffortFollow: 'Follow the model default',
        defaultEffortNote: 'Applied when you switch to this model in the picker; when unset, the Harness decides.',
        defaultEffortStale: '(stale: {id})',
        effortAuto: 'Auto',
        defaultEffortAutoNote: 'Auto lets dsh-thinking-levels pick the effort each round from tool history; without that plugin this level is not offered.',
        cacheHitPrice: 'Input · cache hit',
        cacheMissPrice: 'Input · cache miss',
        outputPrice: 'Output',
        perMillion: 'CNY / million tokens',
        deepseekTag: 'DeepSeek',
        deepseekNote: 'Official peak/off-peak prices are used by default; a complete custom price set takes precedence.',
        priceSourceOfficial: 'Official',
        priceSourceCustom: 'Custom',
        priceModeLabel: 'Price source',
        priceModeNote: 'Official prices use the built-in peak/off-peak tables; Coding Plan still counts usage but charges nothing. Switching back to custom prices keeps the numbers you had.',
        priceModeCustom: 'Custom prices',
        priceModeFlash: 'DeepSeek V4.1 Flash official prices',
        priceModePro: 'DeepSeek V4 Pro official prices',
        priceModeCoding: 'Coding Plan (not billed)',
        codingPlanNote: 'Usage is still counted, but nothing is billed.',
        codingPlanShort: 'Coding Plan · not billed',
        customPriceNote: 'All three prices are needed before an amount appears; switch the price source above to return to official prices.',
        peak: 'Peak',
        offPeak: 'Off-peak',
        deepseekSchedule: 'Peak: Beijing time Mon–Fri 09:00–12:00 and 14:00–18:00, excluding Chinese statutory holidays; all other times are off-peak.',
        pricePlaceholder: 'Not set',
        priceUnset: 'Not priced',
        priceHitShort: 'hit',
        priceMissShort: 'miss',
        priceOutShort: 'out',
        priceUnit: 'CNY/M',
        invalidPrice: 'Prices must be non-negative numbers, or blank when unset.',
        saveFailed: 'Save failed: {message}',
        formula: 'Estimate: cached input × hit price + (uncached input + cache write) × miss price + output × output price.',
        formulaNote: 'Prices are per million tokens. Cache writes use the cache-miss price; models without a full price set produce no amount.',
        settingsOpen: 'Edit in Settings',
        costEstimate: 'Cost estimate',
        costDetails: 'Composer cost estimate',
        close: 'Close',
        thisTurn: 'Turn',
        sessionTotal: 'Session',
        cacheHit: 'Cache hit rate',
        tokens: 'Input / output',
        turn: 'Turn',
        content: 'Content',
        time: 'Time',
        model: 'Model',
        cost: 'Cost',
        byModel: 'By model',
        excludedShort: 'Excluded',
        partial: 'partly unpriced',
        partialShort: 'partly unpriced',
        partialNote: 'Some non-DeepSeek calls do not have a complete price set; the total includes only priced calls.',
        showUnpricedNotice: 'Show unpriced notices',
        unpricedRoutes: 'Unpriced routes',
        addPrice: 'Add price',
        priceSaved: 'Price saved',
        archiveSection: 'Historical prices',
        archiveHint: 'Calls to removed models stay priced from this book; you do not need to add them back to the model list.',
        clearArchive: 'Clear all',
        archiveEmpty: 'No historical prices yet',
        addArchive: 'Add historical price',
        archiveProvider: 'Provider',
        archiveModel: 'Model',
        archiveConflict: 'This route is still in the configured list; edit its price above instead.',
        invalidRoute: 'Provider and model are both required.',
        remove: 'Remove',
        estimateNote: 'Amounts are estimated from token usage and cache hits in the session log; DeepSeek uses built-in peak/off-peak prices at the event time, and the provider bill is authoritative.',
        webToolNote: 'Includes DeepSeek Search/Fetch per-request fees {amount} (search {searchBilled}/{searchCalls}, fetch {fetchBilled}/{fetchCalls}; only the standalone Search/Fetch APIs count — in-turn web search is already paid as tokens and is not charged again).',
        inTurnSearchNote: 'In-turn web search ran {count} time(s): DeepSeek bills those as model tokens, and the session log records only the auxiliary request without its usage, so they add a count but no amount.',
        inTurnSearchTip: 'This turn made {count} in-turn web search(es), billed as model tokens and not priced separately',
        pageFirst: 'First page',
        pagePrev: 'Previous page',
        pageNext: 'Next page',
        pageLast: 'Last page',
        pageInput: 'Page number',
        listSep: ', ',
        turnCost: 'Cost',
        turnTokens: 'Turn tokens',
        displaySection: 'Turn-tail display',
        displayFields: 'Shown items',
        displayLook: 'Appearance',
        modelsSection: 'Model order and prices',
        modelsHint: 'The number at the left of each row is editable: type a target position and press Enter (the arrows still nudge); prices are per million tokens, and the price source switches between your own prices and the built-in official tables.',
        displayTurnTail: 'Show the turn tail',
        displayDock: 'Show the composer cost estimate',
        dockSection: 'Composer cost estimate',
        dockHint: 'Controls the cost bar below the composer and its detail panel.',
        displayHint: 'Choose what appears below each completed turn; click Save to apply.',
        displayModels: 'Models used',
        displayProvider: 'Model provider',
        displayCost: 'Turn cost',
        displayTokens: 'Token usage',
        displayCacheHit: 'Cache hit rate',
        displayLabels: 'Show text labels',
        displayFontSize: 'Font size',
        displayDensity: 'Spacing',
        displayWeight: 'Font weight',
        fontSizeSmall: 'Small',
        fontSizeNormal: 'Normal',
        fontSizeLarge: 'Large',
        densityCompact: 'Compact',
        densityComfortable: 'Comfortable',
        weightNormal: 'Regular',
        weightBold: 'Bold',
        pickerSection: 'Model picker',
        takeoverPicker: 'Take over the model picker',
        takeoverHint: 'On: use this plugin’s picker with your custom model order. Off: restore the built-in DSH picker.',
        chooseModel: 'Select model',
        loadingModels: 'Loading models…',
        searchModel: 'Search models',
        noMatch: 'No matching model',
        pickerEmpty: 'No model available',
        reasoningEffort: 'Reasoning effort',
        teamLabel: 'Enable agent teamwork',
        teamInfoLabel: 'About agent teamwork',
        teamHint: 'Coordinate work and progress across agents with a shared task board for better results on complex tasks, with correspondingly higher token costs.',
        teamOffTitle: 'Disable agent teamwork?',
        teamOffDesc: 'Disabling agent teamwork during a conversation stops the use of shared task tools and team coordination instructions.',
        teamOffWarn: 'Disabling it may affect cache reuse, increase subsequent token usage and costs, and affect collaboration on the current task.',
        teamOffConfirmAction: 'Disable',
        teamCancel: 'Cancel',
        teamFailed: 'Could not confirm the agent teamwork setting was saved. Try again: {message}',
        providerDefault: 'Provider default',
        switching: 'Switching…',
        pickerRetry: 'Reload',
        pickerAria: 'Select model and reasoning effort',
        pickerUnavailable: 'The model directory is not ready; reload the page',
      },
    }

    const t = (key, values) => {
      const active = localeService?.getSnapshot?.().active ?? 'zh'
      const dict = active.toLowerCase().startsWith('en') ? STRINGS.en : STRINGS.zh
      const template = dict[key] ?? STRINGS.zh[key] ?? key
      return values === undefined
        ? template
        : template.replace(/\{(\w+)\}/g, (match, name) => values[name] === undefined ? match : String(values[name]))
    }

    // dsh-thinking-levels advertises an `auto` level; spell it out so the menu and
    // the settings card do not read it as a missing or broken value.
    const effortOptionName = (translate, effort) =>
      effort.id === 'auto' ? translate('effortAuto') : effort.name

    // DeepSeek's own providers still advertise `off` on the wire while the native
    // picker hides it, so the two menus would disagree. Mirror that rule here and
    // keep `off` visible only when it is the level already in effect.
    const OFF_HIDDEN_PROVIDERS = new Set(['deepseek-account', 'deepseek-official'])
    const visibleEfforts = (efforts, provider, keepId) => {
      if (Array.isArray(efforts) === false) return []
      if (OFF_HIDDEN_PROVIDERS.has(provider) === false) return [...efforts]
      return efforts.filter((effort) => effort.id !== 'off' || effort.id === keepId)
    }

    let localeService
    let modelDirectories
    let modelDirectoryRevision = 0
    const modelDirectoryListeners = new Set()

    function publishModelDirectories(next) {
      if (next === undefined || next === modelDirectories) return
      modelDirectories = next
      modelDirectoryRevision += 1
      for (const listener of [...modelDirectoryListeners]) listener()
    }

    function subscribeModelDirectories(listener) {
      modelDirectoryListeners.add(listener)
      return () => modelDirectoryListeners.delete(listener)
    }

    function useModelDirectoriesRevision() {
      return useSyncExternalStore(
        subscribeModelDirectories,
        () => modelDirectoryRevision,
        () => 0,
      )
    }

    // The Agent Teams remote arrives with the client plugin that owns it. Keep it
    // in a tiny store so the picker re-renders when the service shows up late.
    let agentTeamsRemote = null
    const agentTeamsListeners = new Set()

    function publishAgentTeams(next) {
      if (next === agentTeamsRemote) return
      agentTeamsRemote = next ?? null
      for (const listener of [...agentTeamsListeners]) listener()
    }

    function useAgentTeamsRemote() {
      return useSyncExternalStore(
        (listener) => {
          agentTeamsListeners.add(listener)
          return () => agentTeamsListeners.delete(listener)
        },
        () => agentTeamsRemote,
        () => null,
      )
    }

    function subscribeLocale(listener) {
      return localeService?.subscribe?.(listener) ?? (() => {})
    }

    function localeRevision() {
      return localeService?.getSnapshot?.().revision ?? 0
    }

    function useT() {
      useSyncExternalStore(subscribeLocale, localeRevision, () => 0)
      return t
    }

    const DISPLAY_DEFAULTS = Object.freeze({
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

    const DISPLAY_STORAGE_KEY = 'dsh-model-billing.display'

    function clearStoredDisplay() {
      try {
        localStorage.removeItem(DISPLAY_STORAGE_KEY)
      } catch {
        // Ignore unavailable storage.
      }
    }

    // Older builds mirrored display settings into localStorage, which made the
    // browser a second source of truth that could never sync across devices.
    // Clear the legacy key once; the Host state is now the only copy.
    clearStoredDisplay()

    function readDisplay(data) {
      const source = data?.display
      return source !== null && typeof source === 'object' && !Array.isArray(source)
        ? { ...DISPLAY_DEFAULTS, ...source }
        : { ...DISPLAY_DEFAULTS }
    }

    // ---------------------------------------------------------------------
    // Shared catalog state
    // ---------------------------------------------------------------------

    const catalog = {
      snap: { status: 'idle', data: null, error: null },
      listeners: new Set(),
      inflight: null,
      generation: 0,
    }

    const REQUEST_TIMEOUT_MS = 8000

    async function requestJson(url, options) {
      const controller = typeof AbortController === 'function' ? new AbortController() : null
      const timeout = controller === null
        ? null
        : setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
      let response
      try {
        response = await fetch(url, {
          credentials: 'same-origin',
          cache: 'no-store',
          ...options,
          signal: options?.signal ?? controller?.signal ?? null,
          headers: {
            accept: 'application/json',
            ...(options?.headers ?? {}),
          },
        })
      } catch (error) {
        if (timeout !== null) clearTimeout(timeout)
        throw controller !== null && error?.name === 'AbortError'
          ? new Error(`timeout after ${REQUEST_TIMEOUT_MS}ms`)
          : error
      }
      if (timeout !== null) clearTimeout(timeout)
      let body
      try {
        body = await response.json()
      } catch {
        throw new Error(`HTTP ${response.status}`)
      }
      if (!response.ok || body?.ok === false) {
        throw new Error(body?.message ?? `HTTP ${response.status}`)
      }
      return body
    }

    function emitCatalog() {
      for (const listener of [...catalog.listeners]) listener()
    }

    function setCatalog(draft) {
      catalog.snap = { ...catalog.snap, ...draft }
      emitCatalog()
    }

    async function ensureCatalog(force = false) {
      if (!force && catalog.snap.status === 'ready') return catalog.snap.data
      if (catalog.inflight !== null && !force) return catalog.inflight
      catalog.generation += 1
      const generation = catalog.generation
      // A background refresh keeps the previous data on screen: flipping to
      // "loading" would unmount the picker seat and flash the native picker.
      const hasData = catalog.snap.data !== null
      setCatalog(hasData ? { error: null } : { status: 'loading', error: null })
      // A forced read must also bypass the Host's 60s adapter caches, or a model
      // added moments ago stays invisible until that window expires.
      const operation = requestJson(force ? '/model-billing/catalog?refresh=1' : '/model-billing/catalog')
        .then((data) => {
          if (generation !== catalog.generation) return data
          setCatalog({ status: 'ready', data, error: null })
          return data
        })
        .catch((error) => {
          if (generation === catalog.generation) {
            const message = error instanceof Error ? error.message : String(error)
            setCatalog(hasData ? { error: message } : { status: 'error', error: message })
          }
          return null
        })
        .finally(() => {
          if (catalog.inflight === operation) catalog.inflight = null
        })
      catalog.inflight = operation
      return operation
    }

    function subscribeCatalog(listener) {
      catalog.listeners.add(listener)
      if (catalog.snap.status === 'idle') void ensureCatalog()
      return () => catalog.listeners.delete(listener)
    }

    function catalogSnapshot() {
      return catalog.snap
    }

    function useCatalog() {
      return useSyncExternalStore(subscribeCatalog, catalogSnapshot, catalogSnapshot)
    }

    // Everything that changes the configured model list Host-side announces
    // itself here; the native model-selection client re-reads its directory on
    // the same events. Without this the catalog was fetched once per page load,
    // so a model added in Settings → Models only appeared after a DSH restart.
    const CATALOG_EVENTS = [
      'llm/models-updated',
      'llm/adapters-updated',
      'settings/document-updated',
      'credentials/record-updated',
      'credentials/reference-updated',
    ]

    // One settings edit can announce itself through several events; coalesce
    // them so the adapters are hit once instead of once per event.
    const CATALOG_REFRESH_DELAY_MS = 250
    let catalogRefreshTimer = null

    function scheduleCatalogRefresh() {
      if (catalogRefreshTimer !== null) return
      catalogRefreshTimer = setTimeout(() => {
        catalogRefreshTimer = null
        void ensureCatalog(true)
      }, CATALOG_REFRESH_DELAY_MS)
    }

    function watchCatalogEvents(ctx) {
      ctx.inject(['remote'], (scope) => {
        const disposers = []
        for (const event of CATALOG_EVENTS) {
          try {
            disposers.push(scope.remote.$on(event, scheduleCatalogRefresh))
          } catch {
            // Forwarded events need interactions=answer; without them the
            // catalog still loads once on mount.
          }
        }
        return () => {
          for (const dispose of disposers) dispose()
          if (catalogRefreshTimer !== null) {
            clearTimeout(catalogRefreshTimer)
            catalogRefreshTimer = null
          }
        }
      })
    }

    // ---------------------------------------------------------------------
    // Shared session usage state
    // ---------------------------------------------------------------------

    const usageSlots = new Map()
    const USAGE_DEBOUNCE_MS = 300

    function usageSlot(sessionId) {
      let slot = usageSlots.get(sessionId)
      if (slot === undefined) {
        slot = {
          snap: { status: 'idle', data: null, error: null },
          listeners: new Set(),
          inflight: null,
          generation: 0,
          revision: null,
          pending: null,
          refs: 0,
          rowsByTurn: new Map(),
        }
        usageSlots.set(sessionId, slot)
      }
      slot.refs += 1
      return slot
    }

    function releaseSlot(sessionId, slot) {
      slot.refs = Math.max(0, slot.refs - 1)
      if (slot.listeners.size > 0 || slot.refs > 0) return
      if (slot.pending !== null) {
        clearTimeout(slot.pending)
        slot.pending = null
      }
      usageSlots.delete(sessionId)
    }

    function emitUsage(slot) {
      for (const listener of [...slot.listeners]) listener()
    }

    function ensureUsage(sessionId, revision, force = false) {
      const slot = usageSlot(sessionId)
      if (!force && slot.revision === revision && slot.snap.status !== 'error') return
      if (slot.inflight !== null && !force) return
      slot.revision = revision
      if (slot.pending !== null) clearTimeout(slot.pending)
      // Collapse the token-counter updates a streaming reply produces into one
      // trailing request instead of one request per token.
      slot.pending = setTimeout(() => {
        slot.pending = null
        void fetchUsage(sessionId, revision)
      }, USAGE_DEBOUNCE_MS)
    }

    function fetchUsage(sessionId, revision) {
      const slot = usageSlots.get(sessionId)
      if (slot === undefined) return
      slot.generation += 1
      const generation = slot.generation
      slot.snap = { ...slot.snap, status: 'loading', error: null }
      emitUsage(slot)
      const operation = requestJson(`/model-billing/usage?sessionId=${encodeURIComponent(sessionId)}`)
        .then((data) => {
          if (generation !== slot.generation) return
          // Index once per fetch rather than scanning the row list on every
          // turn render.
          slot.snap = { status: 'ready', data, rowsByTurn: indexRowsByTurn(data), error: null }
          slot.rowsByTurn = slot.snap.rowsByTurn
          emitUsage(slot)
        })
        .catch((error) => {
          if (generation !== slot.generation) return
          slot.snap = {
            status: 'error',
            data: slot.snap.data,
            rowsByTurn: slot.snap.rowsByTurn,
            error: error instanceof Error ? error.message : String(error),
          }
          emitUsage(slot)
        })
        .finally(() => {
          if (slot.inflight === operation) slot.inflight = null
        })
      slot.inflight = operation
      return operation
    }

    function indexRowsByTurn(data) {
      const index = new Map()
      if (Array.isArray(data?.usage?.turns)) {
        for (const row of data.usage.turns) index.set(row.turn, row)
      }
      return index
    }

    function useSessionUsage(sessionId, revision) {
      const slot = usageSlot(sessionId)
      useEffect(() => () => releaseSlot(sessionId, slot), [sessionId, slot])
      const snap = useSyncExternalStore(
        (listener) => {
          slot.listeners.add(listener)
          return () => slot.listeners.delete(listener)
        },
        () => slot.snap,
        () => slot.snap,
      )
      useEffect(() => {
        if (sessionId !== undefined && revision !== null) ensureUsage(sessionId, revision)
      }, [sessionId, revision])
      return snap
    }

    function tokenUsageRevision(tokenUsage) {
      if (tokenUsage === undefined || tokenUsage === null) return 'none'
      return [
        tokenUsage.uncachedInputTokens ?? '',
        tokenUsage.outputTokens ?? '',
        tokenUsage.cacheReadTokens ?? '',
        tokenUsage.cacheWriteTokens ?? '',
      ].join(':')
    }

    // ---------------------------------------------------------------------
    // Formatting
    // ---------------------------------------------------------------------

    function formatMoney(value) {
      if (value === null || value === undefined || !Number.isFinite(value)) return '—'
      if (value === 0) return '¥0'
      const fixed = value.toFixed(2)
      return fixed === '0.00' ? '<¥0.01' : `¥${fixed}`
    }

    function formatTokens(value) {
      if (!Number.isFinite(value)) return '—'
      if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`
      if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`
      return String(Math.round(value))
    }

    function formatPercent(value) {
      return value === null || value === undefined ? '—' : `${(value * 100).toFixed(1)}%`
    }

    function formatPrice(value) {
      if (value === null || value === undefined) return '—'
      return String(Number(value.toFixed(6)))
    }

    function PriceLines({ pricing, translate, showSource = true }) {
      // Coding Plan is a price source, not a price set: one line says everything.
      if (pricing?.codingPlan === true || pricing?.mode === 'coding-plan') {
        return h('div', { className: 'mb-picker-prices' },
          h('div', { className: 'mb-picker-price-line' }, translate('codingPlanShort')))
      }
      const source = showSource === false ? null : pricing?.source === 'official'
        ? translate('priceSourceOfficial')
        : pricing?.source === 'user' ? translate('priceSourceCustom') : null
      const sourceLine = source === null ? null : h('div', { className: 'mb-picker-price-source' }, source)
      // A named built-in table says which vendor rates these lines are.
      const tableLine = typeof pricing?.mode === 'string' && typeof pricing?.label === 'string'
        ? h('div', { className: 'mb-picker-price-source' }, pricing.label)
        : null
      if (pricing?.builtin === true) {
        const line = (label, prices) =>
          `${label} ${translate('priceHitShort')} ${formatPrice(prices?.cacheHit)} · ${translate('priceMissShort')} ${formatPrice(prices?.cacheMiss)} · ${translate('priceOutShort')} ${formatPrice(prices?.output)} ${translate('priceUnit')}`
        return h('div', { className: 'mb-picker-prices' },
          sourceLine,
          tableLine,
          h('div', { className: 'mb-picker-price-line' }, line(translate('peak'), pricing.peak)),
          h('div', { className: 'mb-picker-price-line' }, line(translate('offPeak'), pricing.offPeak)))
      }
      const hasAny = pricing !== null && pricing !== undefined
        && [pricing.cacheHit, pricing.cacheMiss, pricing.output].some((value) => typeof value === 'number')
      if (!hasAny) {
        return h('div', { className: 'mb-picker-prices' }, translate('priceUnset'))
      }
      return h('div', { className: 'mb-picker-prices' },
        sourceLine,
        h('div', { className: 'mb-picker-price-line' },
          `${translate('priceHitShort')} ${formatPrice(pricing.cacheHit)} · ${translate('priceMissShort')} ${formatPrice(pricing.cacheMiss)} · ${translate('priceOutShort')} ${formatPrice(pricing.output)} ${translate('priceUnit')}`))
    }

    function timeText(timestamp) {
      if (!Number.isFinite(timestamp) || timestamp <= 0) return ''
      try {
        return new Date(timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
      } catch {
        return ''
      }
    }

    // ---------------------------------------------------------------------
    // Styles
    // ---------------------------------------------------------------------

    const CSS = `
      .mb-page { max-width: 780px; padding: 6px 2px 48px; color: var(--dsw-alias-label-primary, #e8e8ea); font: 13px/1.5 var(--ds-font-family, system-ui, -apple-system, "Segoe UI", sans-serif); }
      .mb-page * { box-sizing: border-box; }
      .mb-hero { display: flex; align-items: flex-start; gap: 14px; margin: 0 0 16px; }
      .mb-mark { flex: none; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 11px; overflow: hidden; line-height: 0; }
      .mb-mark svg { width: 42px; height: 42px; display: block; }
      .mb-hero h2 { margin: 0 0 4px; font-size: 20px; line-height: 1.25; font-weight: 650; }
      .mb-hero p { margin: 0; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12.5px; }
      .mb-hero .mb-hero-note { margin-top: 6px; text-align: right; font-size: 11.5px; color: var(--dsw-alias-label-tertiary, #8a8a92); }
      .mb-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 0 0 2px; }
      .mb-bar-count { color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; }
      .mb-bar-count[data-tone="error"] { color: var(--dsw-alias-state-error-primary, #f85149); }
      .mb-bar-count[data-tone="success"] { color: var(--dsw-alias-state-success-primary, #3fb950); }
      .mb-muted { color: var(--dsw-alias-label-secondary, #a5a5ad); }
      .mb-spacer { flex: 1; }
      .mb-btn { appearance: none; height: 30px; padding: 0 11px; border: 1px solid var(--dsw-alias-border-l2, #3a3a3d); border-radius: 7px; background: var(--dsw-alias-bg-layer-1, #202024); color: var(--dsw-alias-label-primary, #e8e8ea); font: inherit; font-size: 12px; cursor: pointer; }
      .mb-btn:not(.mb-btn-primary):hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2, #26262a); }
      .mb-btn:disabled { opacity: 1; color: var(--dsw-alias-label-secondary, #a5a5ad); border-color: var(--dsw-alias-border-l1, rgba(255, 255, 255, .1)); background: var(--dsw-alias-bg-layer-1, #202024); cursor: default; }
      .mb-btn-primary { background: var(--dsw-alias-brand-primary, #3b82f6); border-color: var(--dsw-alias-brand-primary, #3b82f6); color: var(--dsw-alias-bg-base, #14141a); font-weight: 600; }
      .mb-btn-primary:hover:not(:disabled) { opacity: .9; }
      .mb-btn-primary:disabled { background: var(--dsw-alias-bg-layer-2, #26262a); border-color: var(--dsw-alias-border-l2, #3a3a3d); color: var(--dsw-alias-label-secondary, #a5a5ad); }
      .mb-btn-icon { width: 28px; height: 28px; padding: 0; font-size: 13px; }
      .mb-status { min-height: 18px; margin: 2px 2px 0; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; }
      .mb-status[data-tone="error"] { color: var(--dsw-alias-state-error-primary, #f85149); }
      .mb-status[data-tone="success"] { color: var(--dsw-alias-state-success-primary, #3fb950); }
      .mb-group { margin-top: 16px; border: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .1)); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #202024); overflow: hidden; }
      .mb-group-head { padding: 13px 16px 11px; border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .08)); }
      .mb-group-head h3 { margin: 0; font-size: 13.5px; font-weight: 600; }
      .mb-group-head p { margin: 3px 0 0; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; }
      .mb-group-body { padding: 0 16px; }
      .mb-row { display: flex; align-items: center; gap: 18px; min-height: 52px; padding: 10px 0; border-top: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .07)); }
      .mb-row:first-child { border-top: 0; }
      .mb-row.is-disabled { opacity: .48; }
      .mb-row-copy { flex: 1; min-width: 0; }
      .mb-row-label { font-size: 12.8px; font-weight: 500; }
      .mb-row-desc { margin-top: 2px; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 11.5px; }
      .mb-row-control { flex: none; display: flex; align-items: center; gap: 6px; }
      .mb-subhead { padding: 12px 0 2px; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; border-top: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .07)); }
      .mb-subhead:first-child { border-top: 0; }
      .mb-switch { position: relative; width: 38px; height: 22px; padding: 0; border: 1px solid var(--dsw-alias-border-l2, #3a3a3d); border-radius: 999px; background: var(--dsw-alias-bg-layer-2, #26262a); cursor: pointer; transition: background .14s ease, border-color .14s ease; }
      .mb-switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .3); transition: transform .14s ease; }
      .mb-switch[aria-checked="true"] { border-color: transparent; background: var(--dsw-alias-brand-primary, #3b82f6); }
      .mb-switch[aria-checked="true"]::after { transform: translateX(16px); background: var(--dsw-alias-bg-base, #14141a); }
      .mb-switch:disabled { opacity: .38; cursor: not-allowed; }
      .mb-switch:focus-visible, .mb-btn:focus-visible, .mb-select:focus-visible, .mb-input:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, #3b82f6); outline-offset: 2px; }
      .mb-select { max-width: 230px; height: 28px; padding: 0 28px 0 9px; border: 1px solid var(--dsw-alias-border-l2, #3a3a3d); border-radius: 7px; background: var(--dsw-alias-bg-layer-2, #26262a); color: var(--dsw-alias-label-primary, #e8e8ea); font: inherit; font-size: 12px; cursor: pointer; }
      .mb-select:disabled { cursor: not-allowed; opacity: .5; }
      .mb-model { padding: 12px 0; border-top: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .07)); }
      .mb-model-hidden { opacity: .62; }
      .mb-mode-row { display: flex; align-items: center; gap: 10px; padding: 8px 2px 0; }
      .mb-mode-label { font-size: 12px; color: var(--dsw-alias-label-secondary, #a5a5ad); }
      .mb-mode-select { flex: none; width: auto; min-width: 168px; }
      .mb-mode-note { margin: 0; padding: 2px 2px 10px; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #a5a5ad); }
      .mb-effort { display: grid; gap: 4px; }
      .mb-effort-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .mb-effort-note { margin: 0; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #a5a5ad); }
      .mb-pos-input { flex: none; width: 40px; height: 22px; margin-top: 1px; padding: 0 2px; border: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .1)); border-radius: 6px; background: var(--dsw-alias-bg-layer-2, #26262a); color: var(--dsw-alias-label-secondary, #a5a5ad); font: inherit; font-size: 11px; text-align: center; font-variant-numeric: tabular-nums; cursor: text; }
      .mb-pos-input:hover, .mb-pos-input:focus { border-color: var(--dsw-alias-border-l2, #3a3a3d); background: var(--dsw-alias-bg-layer-1, #202024); color: var(--dsw-alias-label-primary, #e8e8ea); }
      .mb-pos-input:focus { outline: 2px solid var(--dsw-alias-brand-primary, #3b82f6); outline-offset: 1px; }
      .mb-switch-sm { width: 30px; height: 18px; }
      .mb-switch-sm::after { width: 12px; height: 12px; }
      .mb-switch-sm[aria-checked="true"]::after { transform: translateX(12px); }
      .mb-model:first-child { border-top: 0; }
      .mb-model-head { display: flex; align-items: flex-start; gap: 10px; }
      .mb-name { display: flex; align-items: center; gap: 6px; min-width: 0; font-size: 12.8px; font-weight: 500; }
      .mb-name-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .mb-sub { margin-top: 2px; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 11.5px; overflow-wrap: anywhere; }
      .mb-head-actions { margin-left: auto; display: flex; align-items: center; gap: 6px; flex: none; }
      .mb-tag { display: inline-block; padding: 1px 6px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2, #26262a); color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 10.5px; font-weight: 500; white-space: nowrap; }
      .mb-tag-excluded { color: var(--dsw-alias-state-warn-primary); }
      .mb-model-body { margin: 10px 0 0 32px; display: grid; gap: 10px; }
      .mb-price-group { border: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .08)); border-radius: 9px; padding: 10px 12px 12px; }
      .mb-price-group-title { display: flex; gap: 8px; align-items: baseline; margin-bottom: 8px; font-size: 12.5px; font-weight: 600; }
      .mb-price-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
      .mb-field { display: grid; gap: 4px; min-width: 0; }
      .mb-field-label { color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 11px; }
      .mb-input { width: 100%; height: 30px; border: 1px solid var(--dsw-alias-border-l2, #3a3a3d); border-radius: 7px; background: var(--dsw-alias-bg-layer-2, #26262a); color: var(--dsw-alias-label-primary, #e8e8ea); padding: 0 9px; font: inherit; font-size: 12px; font-variant-numeric: tabular-nums; }
      .mb-input:focus { border-color: var(--dsw-alias-brand-primary, #3b82f6); }
      .mb-note { margin: 8px 0 0; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; }
      .mb-warn { margin: 6px 0 0; color: var(--dsw-alias-state-warn-primary, #d29922); font-size: 12px; }
      .mb-empty { border: 1px dashed var(--dsw-alias-border-l2, #3a3a3d); border-radius: 10px; padding: 22px; text-align: center; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; }
      .mb-footer-note { margin: 12px 2px 0; color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 11.5px; }
      .mb-archive-row { padding: 11px 0; border-top: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .07)); display: grid; gap: 8px; }
      .mb-archive-row:first-child { border-top: 0; }
      .mb-archive-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 8px; align-items: center; }
      .mb-archive-actions { display: flex; gap: 8px; padding: 11px 0; border-top: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .07)); }
      .mb-route-editor { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; padding: 10px 0 0; border-top: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, .07)); }
      .mb-route-editor .mb-input { flex: 1 1 104px; width: auto; min-width: 84px; }
      .mb-route-editor .mb-btn { flex: none; }
      .mb-dock { align-self: center; display: flex; flex-direction: column; align-items: flex-start; color: var(--dsw-alias-label-tertiary); font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px); line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px)); }
      .mb-dock-trigger { appearance: none; border: 0; background: transparent; color: inherit; font: inherit; line-height: inherit; padding: 1px 8px; border-radius: var(--dsw-radius-sm); display: inline-flex; align-items: center; gap: 6px; cursor: pointer; text-align: left; max-width: 100%; flex-wrap: nowrap; }
      .mb-dock-trigger:hover, .mb-dock-trigger[aria-expanded="true"] { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); }
      .mb-dock-amount { color: var(--dsw-alias-label-secondary); font-weight: 500; font-variant-numeric: tabular-nums; }
      .mb-dock-sep { opacity: .55; }
      .mb-dock-icon { flex: none; width: 14px; height: 14px; }
      .mb-dock-caret { font-size: 10px; opacity: .7; }
      .mb-panel { box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-1)); border-radius: var(--dsw-radius-lg, 10px); padding: 10px 12px; color: var(--dsw-alias-label-primary); }
      .mb-panel-floating { position: fixed; z-index: 1200; max-width: calc(100vw - 24px); max-height: min(430px, calc(100vh - 96px)); overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, var(--dsw-alias-border-l2)) transparent; box-shadow: var(--dsw-elevation-prominent); backdrop-filter: var(--dsw-menu-backdrop-filter, none); }
      .mb-panel-head { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
      .mb-panel-title { font-weight: 600; }
      .mb-panel-close { margin-left: auto; width: 24px; height: 24px; border: 0; border-radius: var(--dsw-radius-sm); background: 0 0; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 18px; line-height: 20px; cursor: pointer; }
      .mb-panel-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .mb-summary { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 10px; }
      .mb-summary-item { background: var(--dsw-alias-bg-layer-2); border-radius: 7px; padding: 7px 9px; min-width: 0; }
      .mb-summary-key { color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .mb-summary-value { font-variant-numeric: tabular-nums; font-weight: 600; overflow-wrap: anywhere; }
      .mb-table { width: 100%; border-collapse: collapse; font-size: 12px; }
      .mb-table th, .mb-table td { text-align: left; padding: 4px 5px; border-bottom: 1px solid var(--dsw-alias-border-l1); vertical-align: top; }
      .mb-table th { color: var(--dsw-alias-label-secondary); font-weight: 500; font-size: 11px; }
      .mb-table td.num, .mb-table th.num { text-align: right; font-variant-numeric: tabular-nums; }
      .mb-table tr:last-child td { border-bottom: 0; }
      .mb-turn-table { table-layout: fixed; }
      .mb-turn-table th, .mb-turn-table td, .mb-turn-table th.num, .mb-turn-table td.num { text-align: left; }
      .mb-turn-table th:nth-child(1), .mb-turn-table td:nth-child(1) { width: 5%; }
      .mb-turn-table th:nth-child(2), .mb-turn-table td:nth-child(2) { width: 25.5%; }
      .mb-turn-table th:nth-child(3), .mb-turn-table td:nth-child(3) { width: 12.5%; }
      .mb-turn-table th:nth-child(4), .mb-turn-table td:nth-child(4) { width: 21%; }
      .mb-turn-table th:nth-child(5), .mb-turn-table td:nth-child(5) { width: 10%; }
      .mb-turn-table th:nth-child(6), .mb-turn-table td:nth-child(6) { width: 16%; }
      .mb-turn-table th:nth-child(7), .mb-turn-table td:nth-child(7) { width: 10%; }
      .mb-turn-preview, .mb-turn-model { color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .mb-turn-model { color: var(--dsw-alias-label-primary); }
      .mb-panel-note { margin: 9px 0 0; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .mb-pager { display: flex; align-items: center; justify-content: flex-start; gap: 2px; margin-top: 8px; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .mb-pager-btn { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border: 0; border-radius: var(--dsw-radius-sm); background: 0 0; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 14px; line-height: 1; cursor: pointer; }
      .mb-pager-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .mb-pager-btn:disabled { opacity: .3; cursor: default; }
      .mb-pager-input { width: 32px; height: 24px; margin: 0 4px; padding: 0; border: 1px solid var(--dsw-alias-border-l2, #3a3a3d); border-radius: var(--dsw-radius-sm); background: 0 0; color: var(--dsw-alias-label-primary); font: inherit; font-size: 11px; text-align: center; font-variant-numeric: tabular-nums; }
      .mb-pager-input:focus { outline: none; border-color: var(--dsw-alias-brand-primary, #3b82f6); }
      .mb-pager-total { font-variant-numeric: tabular-nums; }
      .mb-turn { color: var(--dsw-alias-label-secondary); font-size: 12px; font-variant-numeric: tabular-nums; display: inline-flex; flex-wrap: wrap; align-items: baseline; column-gap: 10px; row-gap: 2px; max-width: 100%; }
      .mb-turn[data-size="small"] { font-size: 11px; }
      .mb-turn[data-size="large"] { font-size: 13px; }
      .mb-turn[data-density="compact"] { column-gap: 6px; }
      .mb-turn-item { white-space: nowrap; }
      .mb-turn strong { color: inherit; font-weight: 600; }
      .mb-turn[data-weight="normal"] { font-weight: 400; }
      .mb-turn[data-weight="normal"] strong { font-weight: 400; }
      .mb-turn[data-weight="bold"] { font-weight: 600; }
      .mb-turn[data-weight="bold"] strong { font-weight: 600; }
      .mb-turn-partial { color: var(--dsw-alias-state-warn-primary); }
      .mb-tag.is-muted { color: var(--dsw-alias-label-secondary); }
      @media (max-width: 720px) {
        .mb-group-head { padding: 11px 12px 9px; }
        .mb-group-body { padding: 0 12px; }
        .mb-model-body { margin-left: 0; }
      }
      .mb-picker { position: relative; display: flex; min-width: 0; }
      .mb-picker-trigger { border-radius: var(--dsw-radius-sm); min-width: 0; max-width: min(360px, 45cqw); height: 28px; color: var(--dsw-alias-label-secondary); cursor: pointer; background: 0 0; border: none; outline: none; align-items: center; gap: 4px; padding: 0 4px 0 8px; font-size: 13px; font-weight: 400; line-height: 20px; display: flex; }
      .mb-picker-trigger:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .mb-picker-trigger:focus-visible { box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); }
      .mb-picker-trigger:disabled { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-secondary)); cursor: default; }
      .mb-picker-icon { display: var(--dsh-composer-model-icon-display, none); flex: none; }
      .mb-picker-name { color: inherit; text-overflow: ellipsis; white-space: nowrap; min-width: 0; overflow: hidden; display: var(--dsh-composer-model-text-display, block); }
      .mb-picker-trigger-effort { text-overflow: ellipsis; white-space: nowrap; min-width: 0; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); flex-shrink: 1000; overflow: hidden; display: var(--dsh-composer-model-text-display, block); }
      .mb-picker-chevron { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); flex: none; transition: transform .12s; }
      .mb-picker-chevron-open { transform: rotate(180deg); }
      .mb-picker-menu { box-sizing: border-box; z-index: 1100; width: min(360px, calc(100vw - 32px)); max-width: min(360px, calc(100vw - 32px)); max-height: min(480px, calc(100vh - 96px)); box-shadow: var(--dsw-elevation-prominent); background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-1)); backdrop-filter: var(--dsw-menu-backdrop-filter, none); color: var(--dsw-alias-label-primary); border: 0; border-radius: var(--dsw-radius-lg, 10px); flex-direction: column; padding: 10px; display: flex; position: fixed; overflow: hidden; }
      .mb-picker-search { box-sizing: border-box; border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); height: 32px; margin: 0 0 6px; padding: 0 9px; font: inherit; font-size: 13px; color: var(--dsw-alias-label-primary); width: 100%; flex: none; }
      .mb-picker-search::placeholder { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); }
      .mb-picker-search:focus { border-color: var(--dsw-alias-state-business-primary); outline: none; }
      .mb-picker-list { min-height: 0; overflow-y: auto; padding: 0 2px; display: flex; flex-direction: column; }
      .mb-picker-group { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); background: var(--dsw-alias-menu-group-header-fill, var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-1))); position: sticky; top: 0; z-index: 1; margin-top: 2px; padding: 5px 10px; font-size: 11px; font-weight: 500; line-height: 16px; }
      /* The first group header opens the list, so the menu's own padding already
         separates it from the top edge; it only drops the inter-group lead-in.
         A negative margin cannot do this: the list is a scroll container, and the
         overflow clip eats any lead-in that leaves its scrollport. */
      .mb-picker-group:first-child { margin-top: 0; }
      .mb-picker-row { box-sizing: border-box; border-radius: var(--dsw-radius-md); width: auto; min-width: 100%; color: inherit; text-align: left; cursor: pointer; background: 0 0; border: none; outline: none; align-items: center; gap: 8px; padding: 10px; font: inherit; display: flex; }
      .mb-picker-row + .mb-picker-row { margin-top: 2px; }
      .mb-picker-row:hover:not(:disabled), .mb-picker-row:focus-visible { background: var(--dsw-alias-interactive-bg-hover); }
      .mb-picker-row:disabled { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-secondary)); cursor: default; }
      .mb-picker-option-copy { flex-direction: column; flex: 1; min-width: 0; gap: 4px; display: flex; }
      .mb-picker-model { color: inherit; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 400; line-height: 20px; overflow: hidden; }
      .mb-picker-prices { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); font-size: 11px; line-height: 17px; font-variant-numeric: tabular-nums; }
      .mb-picker-price-line { white-space: normal; overflow-wrap: anywhere; }
      .mb-picker-price-source { margin-bottom: 2px; color: var(--dsw-alias-label-secondary); font-weight: 600; }
      .mb-picker-check { color: var(--dsw-alias-label-primary); flex: 0 0 14px; place-items: center; display: grid; font-size: 12px; }
      .mb-picker-check svg { width: 14px; height: 14px; }
      .mb-picker-empty { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); padding: 8px; font-size: 12px; line-height: 18px; }
      .mb-picker-divider { border-top: 1px solid var(--dsw-alias-border-l1); margin: 3px 0; }
      .mb-picker-efforts { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; padding: 2px 4px 4px; }
      .mb-picker-efforts-label { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); font-size: 11px; margin-right: 2px; }
      .mb-team-row { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 3px 6px 5px; }
      .mb-team-row .mb-team-label { display: inline-flex; align-items: center; gap: 4px; color: var(--dsw-alias-label-primary, #e8e8ea); font-size: 12px; line-height: 1.35; cursor: default; }
      .mb-team-row .mb-team-switch { flex: none; }
      .mb-team-info-wrap { position: relative; display: inline-flex; align-items: center; }
      .mb-team-info { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary, #a5a5ad)); cursor: pointer; }
      .mb-team-info:hover { color: var(--dsw-alias-label-primary, #e8e8ea); background: var(--dsw-alias-bg-layer-3, #2e2e33); }
      .mb-team-info:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary, #4d6bfe); outline-offset: 1px; }
      .mb-team-tip { position: fixed; z-index: 1200; transform: translate(-100%, -100%); width: max-content; box-sizing: border-box; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l2, #3a3a3d); background: var(--dsw-alias-bg-layer-3, #2e2e33); color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; line-height: 1.5; box-shadow: 0 8px 22px rgba(0, 0, 0, .4); pointer-events: none; }
      .mb-team-confirm { display: flex; flex-direction: column; gap: 7px; padding: 4px 6px 6px; }
      .mb-team-confirm .mb-team-confirm-title { color: var(--dsw-alias-label-primary, #e8e8ea); font-size: 12.5px; font-weight: 600; line-height: 1.4; }
      .mb-team-confirm .mb-team-confirm-text { color: var(--dsw-alias-label-secondary, #a5a5ad); font-size: 12px; line-height: 1.45; }
      .mb-team-confirm .mb-team-confirm-warn { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary, #a5a5ad)); font-size: 11.5px; line-height: 1.45; }
      .mb-team-confirm .mb-team-confirm-actions { display: flex; justify-content: flex-end; gap: 6px; }
      .mb-picker-chip { appearance: none; border: 0; background: 0 0; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11px; height: 24px; padding: 0 7px; border-radius: var(--dsw-radius-sm); cursor: pointer; }
      .mb-picker-chip:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .mb-picker-chip[aria-pressed="true"] { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .mb-picker-error { border-radius: var(--dsw-radius-md); background: var(--dsw-alias-interactive-bg-hover-danger); color: var(--dsw-alias-state-error-primary); margin-bottom: 3px; padding: 6px 7px; font-size: 11px; line-height: 16px; }
      .mb-picker-retry { align-self: flex-start; margin: 0 4px 2px; }
      .mb-picker-status { color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); padding: 4px 7px; font-size: 11px; line-height: 16px; }
      .mb-picker-dot { width: 12px; height: 12px; border: 2px solid var(--dsw-alias-state-business-primary); border-right-color: transparent; border-radius: 50%; flex: none; animation: mb-picker-spin .7s linear infinite; }
      @keyframes mb-picker-spin { to { transform: rotate(360deg); } }
      .mb-picker-toast { position: absolute; left: 8px; right: 8px; bottom: 8px; z-index: 3; border-radius: var(--dsw-radius-md); background: var(--dsw-alias-state-error-primary); color: #fff; padding: 7px 9px; font-size: 12px; line-height: 16px; box-shadow: var(--dsw-elevation-prominent); }
      .mb-fatal { border: 1px solid var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); border-radius: 8px; padding: 12px; }
      @media (max-width: 720px) {
        .mb-price-grid { grid-template-columns: 1fr; }
        .mb-summary { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .mb-head-actions { width: 100%; margin-left: 38px; justify-content: flex-start; }
      }
    `

    const STYLE_MARKER = 'data-dsh-model-billing'

    // The stylesheet belongs to the plugin, not to any one surface, so inject it
    // once into <head> instead of rendering a copy per settings page, dock,
    // panel and picker.
    function ensureStylesheet() {
      if (typeof document === 'undefined') return
      if (document.head.querySelector(`style[${STYLE_MARKER}]`) !== null) return
      const style = document.createElement('style')
      style.setAttribute(STYLE_MARKER, '')
      style.textContent = CSS
      document.head.appendChild(style)
    }

    function Style() {
      ensureStylesheet()
      return null
    }

    // ---------------------------------------------------------------------
    // Settings section
    // ---------------------------------------------------------------------

    const PRICE_FIELDS = ['cacheHit', 'cacheMiss', 'output']
    // Built-in price sources. An empty mode means the user's own prices; the
    // other three name tables the Host owns, so no price is typed twice.
    const PRICE_MODE_IDS = ['deepseek-flash', 'deepseek-v4-pro', 'coding-plan']
    const isPriceMode = (value) => typeof value === 'string' && PRICE_MODE_IDS.includes(value)
    const PRICE_LABEL_KEYS = {
      cacheHit: 'cacheHitPrice',
      cacheMiss: 'cacheMissPrice',
      output: 'outputPrice',
    }

    // The per-turn table is paged so a long session stays readable; every
    // turn is still listed, the pager just walks back through older ones.
    const TURN_PAGE_SIZE = 20

    function toDraftPricing(pricing) {
      const source = pricing ?? {}
      const mode = isPriceMode(source.mode) ? source.mode : ''
      const flat = Object.fromEntries(PRICE_FIELDS.map((field) => [
        field,
        source[field] === null || source[field] === undefined ? '' : String(source[field]),
      ]))
      // The built-in tables ride along so the select can switch modes without a
      // round trip; the flat numbers stay so "custom prices" can restore them.
      return { ...flat, mode, tables: source.tables }
    }

    function toDraft(models) {
      return models.map((model) => ({
        provider: model.provider,
        providerName: model.providerName,
        model: model.model,
        name: model.name,
        isDeepSeek: model.isDeepSeek,
        hidden: model.hidden === true,
        reasoning: model.reasoning,
        effort: typeof model.effort === 'string' && model.effort !== '' ? model.effort : '',
        pricing: toDraftPricing(model.pricing),
      }))
    }

    function toDraftArchive(entries) {
      return (entries ?? []).map((entry) => ({
        provider: entry.provider,
        model: entry.model,
        pricing: toDraftPricing(entry.pricing),
      }))
    }

    function parsePriceInput(value) {
      if (typeof value === 'string' && value.trim() === '') return null
      const number = Number(value)
      if (!Number.isFinite(number) || number < 0 || number > 1e12) return undefined
      return Math.round(number * 1e8) / 1e8
    }

    function SettingsSection() {
      const translate = useT()
      const snap = useCatalog()
      const [draft, setDraft] = useState(null)
      const [archive, setArchive] = useState(null)
      const [display, setDisplay] = useState(null)
      const [dirty, setDirty] = useState(false)
      const [saving, setSaving] = useState(false)
      const [status, setStatus] = useState(null)

      const dirtyRef = useRef(false)
      dirtyRef.current = dirty

      useEffect(() => {
        if (snap.data === null) return
        // Never overwrite edits made while a save round-trip is in flight.
        if (dirtyRef.current) return
        setDraft(toDraft(snap.data.models))
        setArchive(toDraftArchive(snap.data.pricingArchive))
        setDisplay(readDisplay(snap.data))
        setDirty(false)
      }, [snap.data])

      const models = draft ?? []
      const archiveRows = archive ?? []
      const update = (index, change) => {
        setDraft((current) => current === null ? current : current.map((entry, at) => at === index ? change(entry) : entry))
        setDirty(true)
        setStatus(null)
      }

      const updatePrice = (index, field, value) => {
        update(index, (entry) => ({
          ...entry,
          pricing: { ...entry.pricing, [field]: value },
        }))
      }

      // Picking a price source only swaps the mode: the typed prices stay in the
// draft, so going back to custom prices restores what the route had before.
      const setPriceMode = (index, mode) => {
        const next = isPriceMode(mode) ? mode : ''
        update(index, (entry) => ({ ...entry, pricing: { ...entry.pricing, mode: next } }))
      }

      const move = (index, delta) => {
        const target = index + delta
        if (target < 0 || target >= models.length) return
        setDraft((current) => {
          if (current === null) return current
          const next = [...current]
          const [item] = next.splice(index, 1)
          next.splice(target, 0, item)
          return next
        })
        setDirty(true)
        setStatus(null)
      }

      // The typed number is a slot, not "the model that happens to sit there":
      // "before" puts the row at that position, "after" one position further down.
      // The result therefore does not depend on where the row came from.
      const moveTo = (index, position) => {
        const current = draft
        if (current === null || current.length === 0) return
        const total = current.length
        const mode = displayValue.positionMode === 'before' ? 'before' : 'after'
        const slot = Math.max(1, Math.min(total, mode === 'after' ? position + 1 : position))
        const target = slot - 1
        if (target === index) return
        const moved = current[index]
        setDraft((previous) => {
          if (previous === null) return previous
          const next = previous.filter((_, at) => at !== index)
          if (next.length === 0) return [moved]
          next.splice(Math.min(target, next.length), 0, moved)
          return next
        })
        setDirty(true)
        setStatus(null)
      }

      const toggleHidden = (index) => {
        update(index, (entry) => ({ ...entry, hidden: entry.hidden !== true }))
      }

      const setEffort = (index, effort) => {
        update(index, (entry) => ({ ...entry, effort: typeof effort === 'string' ? effort : '' }))
      }

      const updateArchive = (index, change) => {
        setArchive((current) => current === null ? current : current.map((entry, at) => at === index ? change(entry) : entry))
        setDirty(true)
        setStatus(null)
      }

      const updateArchivePrice = (index, field, value) => {
        updateArchive(index, (entry) => ({ ...entry, pricing: { ...entry.pricing, [field]: value } }))
      }

      const addArchive = () => {
        setArchive((current) => [...(current ?? []), { provider: '', model: '', pricing: { cacheHit: '', cacheMiss: '', output: '' } }])
        setDirty(true)
        setStatus(null)
      }

      const removeArchive = (index) => {
        setArchive((current) => current === null ? current : current.filter((entry, at) => at !== index))
        setDirty(true)
        setStatus(null)
      }

      const clearArchive = () => {
        setArchive([])
        setDirty(true)
        setStatus(null)
      }

      const displayValue = display ?? readDisplay(snap.data)

      const updateDisplay = (change) => {
        setDisplay((current) => ({ ...(current ?? readDisplay(snap.data)), ...change }))
        setDirty(true)
        setStatus(null)
      }

      const HERO_ICON = h('svg', {
        viewBox: '0 0 64 64',
        width: 42,
        height: 42,
        'aria-hidden': true,
        focusable: 'false',
      },
        h('defs', null,
          h('linearGradient', { id: 'mb-hero-coin', x1: 8, y1: 6, x2: 56, y2: 58, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: 0, stopColor: '#1f8a8a' }),
            h('stop', { offset: 1, stopColor: '#185a9d' }))),
        h('rect', { x: 4, y: 4, width: 56, height: 56, rx: 14, fill: 'url(#mb-hero-coin)' }),
        h('circle', { cx: 32, cy: 32, r: 19, fill: 'none', stroke: '#ffffff', strokeOpacity: 0.9, strokeWidth: 2.4 }),
        h('path', {
          d: 'M25 23l7 9 7-9',
          fill: 'none',
          stroke: '#ffffff',
          strokeWidth: 2.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
        h('path', { d: 'M32 32v11M25.5 31.5h13M25.5 36.5h13', fill: 'none', stroke: '#ffffff', strokeWidth: 2.4, strokeLinecap: 'round' }),
        h('path', { d: 'M18 47.5h8M28 47.5h8M38 47.5h8', stroke: '#ffffff', strokeOpacity: 0.55, strokeWidth: 2, strokeLinecap: 'round' }))

      const renderHero = () => h('header', { className: 'mb-hero' },
        h('span', { className: 'mb-mark' }, HERO_ICON),
        h('div', null,
          h('h2', null, translate('title')),
          h('p', null, translate('intro')),
          h('p', { className: 'mb-hero-note' }, translate('autoSaveNote'))))

      const switchControl = (checked, onChange, label, disabled = false) => h('button', {
        type: 'button',
        role: 'switch',
        className: 'mb-switch',
        'aria-checked': checked ? 'true' : 'false',
        'aria-label': label,
        title: label,
        disabled,
        onClick: () => onChange(!checked),
      })

      const row = (label, description, control, disabled = false, key) => h('div', {
        className: 'mb-row' + (disabled ? ' is-disabled' : ''),
        key,
      },
        h('div', { className: 'mb-row-copy' },
          h('div', { className: 'mb-row-label' }, label),
          description === undefined ? null : h('div', { className: 'mb-row-desc' }, description)),
        h('div', { className: 'mb-row-control' }, control))

      const group = (title, description, ...children) => h('section', { className: 'mb-group' },
        h('header', { className: 'mb-group-head' },
          h('h3', null, title),
          description === undefined ? null : h('p', null, description)),
        h('div', { className: 'mb-group-body' }, children))

      const toggleRow = (field, label, disabled = false) => row(
        translate(label),
        undefined,
        switchControl(displayValue[field] === true, (next) => updateDisplay({ [field]: next }), translate(label), disabled),
        disabled,
        field)

      const renderDisplaySettings = () => h(Fragment, null,
        group(translate('pickerSection'), translate('takeoverHint'),
          toggleRow('takeoverPicker', 'takeoverPicker')),
        group(translate('dockSection'), translate('dockHint'),
          toggleRow('showDock', 'displayDock'),
          toggleRow('showUnpricedNotice', 'showUnpricedNotice', displayValue.showDock !== true)),
        group(translate('displaySection'), translate('displayHint'),
          toggleRow('showTurnTail', 'displayTurnTail'),
          h('div', { className: 'mb-subhead' }, translate('displayFields')),
          [
            ['showProvider', 'displayProvider'],
            ['showModels', 'displayModels'],
            ['showCost', 'displayCost'],
            ['showTokens', 'displayTokens'],
            ['showCacheHit', 'displayCacheHit'],
            ['showLabels', 'displayLabels'],
          ].map(([field, label]) => {
            const off = displayValue.showTurnTail !== true ||
              (field === 'showProvider' && displayValue.showModels !== true)
            return toggleRow(field, label, off)
          }),
          h('div', { className: 'mb-subhead' }, translate('displayLook')),
          row(translate('displayFontSize'), undefined, h('select', {
            className: 'mb-select',
            value: displayValue.fontSize,
            onChange: (event) => updateDisplay({ fontSize: event.target.value }),
          },
            h('option', { value: 'small' }, translate('fontSizeSmall')),
            h('option', { value: 'normal' }, translate('fontSizeNormal')),
            h('option', { value: 'large' }, translate('fontSizeLarge')))),
          row(translate('displayDensity'), undefined, h('select', {
            className: 'mb-select',
            value: displayValue.density,
            onChange: (event) => updateDisplay({ density: event.target.value }),
          },
            h('option', { value: 'compact' }, translate('densityCompact')),
            h('option', { value: 'comfortable' }, translate('densityComfortable')))),
          row(translate('displayWeight'), undefined, h('select', {
            className: 'mb-select',
            value: displayValue.fontWeight,
            onChange: (event) => updateDisplay({ fontWeight: event.target.value }),
          },
            h('option', { value: 'normal' }, translate('weightNormal')),
            h('option', { value: 'bold' }, translate('weightBold'))))))

      const renderArchive = () => group(translate('archiveSection'), translate('archiveHint'),
        archiveRows.length === 0
          ? h('div', { className: 'mb-empty' }, translate('archiveEmpty'))
          : archiveRows.map((entry, index) => h('div', { className: 'mb-archive-row', key: index },
            h('div', { className: 'mb-archive-head' },
              h('input', {
                className: 'mb-input',
                placeholder: translate('archiveProvider'),
                'aria-label': translate('archiveProvider'),
                value: entry.provider,
                onChange: (event) => updateArchive(index, (current) => ({ ...current, provider: event.target.value })),
              }),
              h('input', {
                className: 'mb-input',
                placeholder: translate('archiveModel'),
                'aria-label': translate('archiveModel'),
                value: entry.model,
                onChange: (event) => updateArchive(index, (current) => ({ ...current, model: event.target.value })),
              }),
              h('button', {
                type: 'button',
                className: 'mb-btn',
                title: translate('remove'),
                'aria-label': translate('remove'),
                onClick: () => removeArchive(index),
              }, translate('remove'))),
            h('div', { className: 'mb-price-grid' },
              typeof entry.pricing.mode === 'string' && entry.pricing.mode !== ''
                // A retired route can sit on a built-in table too; show the card
                // instead of three blanks, which would silently drop the mode on save.
                ? h(PriceLines, { pricing: entry.pricing, translate, showSource: false })
                : PRICE_FIELDS.map((field) => h('input', {
                  key: field,
                  className: 'mb-input',
                  inputMode: 'decimal',
                  placeholder: translate(PRICE_LABEL_KEYS[field]),
                  'aria-label': translate(PRICE_LABEL_KEYS[field]),
                  value: entry.pricing[field] ?? '',
                  onChange: (event) => updateArchivePrice(index, field, event.target.value),
                }))))),
        h('div', { className: 'mb-archive-actions' },
          h('button', { type: 'button', className: 'mb-btn', onClick: addArchive }, translate('addArchive')),
          archiveRows.length === 0
            ? null
            : h('button', {
              type: 'button',
              className: 'mb-btn',
              onClick: clearArchive,
            }, translate('clearArchive'))))

      const save = async () => {
        if (draft === null) return
        const payload = []
        const routeOf = (entry, pricing) => ({
          provider: entry.provider,
          model: entry.model,
          hidden: entry.hidden === true,
          ...(entry.effort ? { effort: entry.effort } : {}),
          pricing,
        })
        for (const entry of draft) {
          const mode = isPriceMode(entry.pricing.mode) ? entry.pricing.mode : ''
          if (mode !== '') {
            // A built-in table (or the zero-cost plan) is stored as its name, not
            // as numbers, so later rate changes reach every route using it.
            payload.push(routeOf(entry, { mode }))
            continue
          }
          const pricing = {}
          const blank = PRICE_FIELDS.every((field) => String(entry.pricing[field] ?? '').trim() === '')
          if (blank) {
            // Three blank fields clear the stored override: a DeepSeek route falls
            // back to its own table, any other route stays unpriced.
            payload.push(routeOf(entry, {}))
            continue
          }
          for (const field of PRICE_FIELDS) {
            const parsed = parsePriceInput(entry.pricing[field])
            if (parsed === undefined) {
              setStatus({ tone: 'error', text: translate('invalidPrice') })
              return
            }
            pricing[field] = parsed
          }
          payload.push(routeOf(entry, pricing))
        }
        const archivePayload = []
        const currentKeys = new Set(draft.map((entry) => `${entry.provider}\u0000${entry.model}`))
        for (const entry of archiveRows) {
          const provider = entry.provider.trim()
          const model = entry.model.trim()
          if (provider === '' && model === '') continue
          if (provider === '' || model === '') {
            setStatus({ tone: 'error', text: translate('invalidRoute') })
            return
          }
          if (currentKeys.has(`${provider}\u0000${model}`)) {
            setStatus({ tone: 'error', text: translate('archiveConflict') })
            return
          }
          const mode = isPriceMode(entry.pricing.mode) ? entry.pricing.mode : ''
          if (mode !== '') {
            archivePayload.push({ provider, model, pricing: { mode } })
            continue
          }
          const pricing = {}
          const blank = PRICE_FIELDS.every((field) => String(entry.pricing[field] ?? '').trim() === '')
          if (blank) {
            archivePayload.push({ provider, model, pricing: {} })
            continue
          }
          for (const field of PRICE_FIELDS) {
            const parsed = parsePriceInput(entry.pricing[field])
            if (parsed === undefined) {
              setStatus({ tone: 'error', text: translate('invalidPrice') })
              return
            }
            pricing[field] = parsed
          }
          archivePayload.push({ provider, model, pricing })
        }
        setSaving(true)
        setStatus(null)
        try {
          await requestJson('/model-billing/save', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ models: payload, pricingArchive: archivePayload, display: displayValue }),
          })
          setDirty(false)
          setStatus({ tone: 'success', text: translate('saved') })
          await ensureCatalog(true)
        } catch (error) {
          setStatus({ tone: 'error', text: translate('saveFailed', { message: error instanceof Error ? error.message : String(error) }) })
        } finally {
          setSaving(false)
        }
      }

      // Auto-save: persist shortly after the last edit. The signature guard keeps a
      // failed save (e.g. a half-typed price) from retrying until the user edits again.
      const saveRef = useRef(null)
      const attemptRef = useRef(null)
      saveRef.current = save
      useEffect(() => {
        if (!dirty || saving) return undefined
        const signature = JSON.stringify([draft, archive, displayValue])
        if (attemptRef.current === signature) return undefined
        attemptRef.current = signature
        const timer = setTimeout(() => { void saveRef.current?.() }, 700)
        return () => clearTimeout(timer)
      }, [dirty, saving, draft, archive, display])

      if (snap.data === null) {
        return h(Fragment, null,
          h(Style),
          h('section', { className: 'mb-page' },
            renderHero(),
            snap.status === 'error'
              ? h('div', { className: 'mb-fatal' },
                h('div', null, translate('loadFailed')),
                h('p', { className: 'mb-note' }, snap.error),
                h('button', { type: 'button', className: 'mb-btn', onClick: () => void ensureCatalog(true) }, translate('retry')))
              : h('p', { className: 'mb-muted' }, translate('loading'))))
      }

      if (draft === null) {
        return h(Fragment, null,
          h(Style),
          h('section', { className: 'mb-page' },
            renderHero(),
            h('p', { className: 'mb-muted' }, translate('loading'))))
      }

      const renderToolbar = () => h('div', { className: 'mb-bar' },
        h('span', { className: 'mb-bar-count' }, translate('modelsCount', { count: models.length })),
        h('span', { className: 'mb-spacer' }),
        h('span', { className: 'mb-bar-count', 'data-tone': saving || dirty ? undefined : status?.tone, role: 'status' },
          saving ? translate('saving') : dirty ? translate('unsaved') : status?.text ?? ''))

      const renderModels = () => group(translate('modelsSection'), translate('modelsHint'),
        h('div', { className: 'mb-mode-row', key: 'position-mode' },
          h('label', { className: 'mb-mode-label', htmlFor: 'mb-position-mode' }, translate('positionModeLabel')),
          h('select', {
            id: 'mb-position-mode',
            className: 'mb-select mb-mode-select',
            value: displayValue.positionMode === 'before' ? 'before' : 'after',
            onChange: (event) => updateDisplay({ positionMode: event.target.value }),
          },
            h('option', { value: 'after' }, translate('positionModeAfter')),
            h('option', { value: 'before' }, translate('positionModeBefore')))),
        h('p', { className: 'mb-mode-note', key: 'position-mode-note' }, translate('positionModeNote')),
        models.length === 0
          ? h('div', { className: 'mb-empty' }, translate('noModels'))
          : models.map((entry, index) => h(SettingsModelCard, {
            key: `${entry.provider}\u0000${entry.model}`,
            entry,
            index,
            count: models.length,
            translate,
            onMove: move,
            onMoveTo: moveTo,
            onToggleHidden: toggleHidden,
            onSetEffort: setEffort,
            onUpdatePrice: updatePrice,
            onSetPriceMode: setPriceMode,
          })))

      if (models.length === 0) {
        // The display controls stay editable with no models configured, so the
        // toolbar (and its auto-save status) must still render here.
        return h(Fragment, null,
          h(Style),
          h('section', { className: 'mb-page' },
            renderHero(),
            renderToolbar(),
            renderDisplaySettings(),
            renderModels(),
            renderArchive(),
            h('p', { className: 'mb-footer-note' }, translate('formula')),
            h('p', { className: 'mb-footer-note' }, translate('formulaNote'))))
      }

      return h(Fragment, null,
        h(Style),
        h('section', { className: 'mb-page' },
          renderHero(),
          renderToolbar(),
          renderDisplaySettings(),
          renderModels(),
          renderArchive(),
          h('p', { className: 'mb-footer-note' }, translate('formula')),
          h('p', { className: 'mb-footer-note' }, translate('formulaNote'))))
    }

    function SettingsModelCard({ entry, index, count, translate, onMove, onMoveTo, onToggleHidden, onSetEffort, onUpdatePrice, onSetPriceMode }) {
      const id = useId()
      const moved = useRef(false)
      const pricing = entry.pricing
      const mode = isPriceMode(pricing.mode) ? pricing.mode : ''
      const coding = mode === 'coding-plan'
      const official = mode !== '' && !coding
      const table = official ? pricing.tables?.[mode] ?? null : null
      // The card ships its own copy of the tables, so switching modes shows the
      // official lines immediately instead of waiting for a reload.
      const shown = table === null ? pricing : { ...table, ...pricing, peak: table.peak, offPeak: table.offPeak, codingPlan: false }
      const modeTitle = mode === ''
        ? translate('priceModeCustom')
        : coding ? translate('codingPlanShort') : table?.label ?? translate('priceModeFlash')
      const custom = entry.isDeepSeek && mode === ''
      const fields = mode !== '' ? null : PRICE_FIELDS.map((field) => {
        const inputId = `${id}-${field}`
        return h('label', { className: 'mb-field', htmlFor: inputId, key: field },
          h('span', { className: 'mb-field-label' }, translate(PRICE_LABEL_KEYS[field])),
          h('input', {
            id: inputId,
            className: 'mb-input',
            type: 'text',
            inputMode: 'decimal',
            autoComplete: 'off',
            placeholder: translate('pricePlaceholder'),
            value: pricing[field],
            onChange: (event) => onUpdatePrice(index, field, event.target.value),
          }))
      })

      const efforts = visibleEfforts(
        entry.reasoning?.efforts,
        entry.provider,
        entry.effort !== '' ? entry.effort : entry.reasoning?.defaultEffort ?? '',
      )
      const staleEffort = efforts.length > 0 && entry.effort !== '' && !efforts.some((effort) => effort.id === entry.effort)
      // `auto` is a scheduling hint rather than a fixed level, so it sits first.
      const orderedEfforts = [
        ...efforts.filter((effort) => effort.id === 'auto'),
        ...efforts.filter((effort) => effort.id !== 'auto'),
      ]
      const effortNote = staleEffort || entry.effort !== 'auto' ? 'defaultEffortNote' : 'defaultEffortAutoNote'
      const effortField = efforts.length === 0 ? null : h('div', { className: 'mb-effort' },
        h('div', { className: 'mb-effort-row' },
          h('label', { className: 'mb-mode-label', htmlFor: `${id}-effort` }, translate('defaultEffort')),
          h('select', {
            id: `${id}-effort`,
            className: 'mb-select mb-mode-select',
            value: entry.effort,
            onChange: (event) => onSetEffort(index, event.target.value),
          },
            h('option', { value: '' }, translate('defaultEffortFollow')),
            orderedEfforts.map((effort) => h('option', { key: effort.id, value: effort.id }, effortOptionName(translate, effort))),
            staleEffort
              ? h('option', { key: '__stale', value: entry.effort }, translate('defaultEffortStale', { id: entry.effort }))
              : null)),
        entry.effort !== '' ? h('p', { className: 'mb-effort-note' }, translate(effortNote)) : null)

      return h('div', { className: entry.hidden === true ? 'mb-model mb-model-hidden' : 'mb-model' },
        h('div', { className: 'mb-model-head' },
          h('input', {
            className: 'mb-pos-input',
            key: `pos-${index + 1}`,
            type: 'text',
            inputMode: 'numeric',
            defaultValue: String(index + 1),
            title: translate('positionHint'),
            'aria-label': translate('position'),
            onChange: () => { moved.current = false },
            onKeyDown: (event) => {
              if (event.key !== 'Enter') return
              event.preventDefault()
              // Enter moves once and then blurs; the blur handler must not move again.
              const value = Number(event.currentTarget.value)
              if (Number.isFinite(value) && value >= 1) {
                moved.current = true
                onMoveTo(index, Math.round(value))
              }
              event.currentTarget.blur()
            },
            onBlur: (event) => {
              if (moved.current) {
                moved.current = false
                return
              }
              const value = Number(event.currentTarget.value)
              if (Number.isFinite(value) && value >= 1) onMoveTo(index, Math.round(value))
            },
          }),
          h('div', { style: { minWidth: 0, flex: 1 } },
            h('div', { className: 'mb-name' },
              h('span', { className: 'mb-name-text' }, entry.name),
              entry.isDeepSeek ? h('span', { className: 'mb-tag' }, translate('deepseekTag')) : null,
              entry.hidden === true ? h('span', { className: 'mb-tag' }, translate('hiddenTag')) : null),
            h('div', { className: 'mb-sub' }, `${entry.providerName} · ${entry.provider} / ${entry.model}`)),
          h('div', { className: 'mb-head-actions' },
            h('button', {
              type: 'button',
              role: 'switch',
              className: 'mb-switch mb-switch-sm',
              'aria-checked': entry.hidden !== true ? 'true' : 'false',
              'aria-label': entry.hidden === true ? translate('show') : translate('hide'),
              title: translate('hiddenHint'),
              onClick: () => onToggleHidden(index),
            }),
            h('button', {
              type: 'button',
              className: 'mb-btn mb-btn-icon',
              disabled: index === 0,
              title: translate('up'),
              'aria-label': translate('up'),
              onClick: () => onMove(index, -1),
            }, '↑'),
            h('button', {
              type: 'button',
              className: 'mb-btn mb-btn-icon',
              disabled: index === count - 1,
              title: translate('down'),
              'aria-label': translate('down'),
              onClick: () => onMove(index, 1),
            }, '↓'))),
        h('div', { className: 'mb-model-body' },
          effortField,
          entry.isDeepSeek ? h('p', { className: 'mb-note', style: { margin: 0 } }, translate('deepseekNote')) : null,
          h('div', { className: 'mb-price-group' },
            h('div', { className: 'mb-mode-row', style: { marginBottom: 2 } },
              h('label', { className: 'mb-mode-label', htmlFor: `${id}-price-mode` }, translate('priceModeLabel')),
              h('select', {
                id: `${id}-price-mode`,
                className: 'mb-select mb-mode-select',
                value: mode,
                onChange: (event) => onSetPriceMode(index, event.target.value),
              },
                h('option', { value: '' }, translate('priceModeCustom')),
                h('option', { value: 'deepseek-flash' }, translate('priceModeFlash')),
                h('option', { value: 'deepseek-v4-pro' }, translate('priceModePro')),
                h('option', { value: 'coding-plan' }, translate('priceModeCoding')))),
            h('div', { className: 'mb-price-group-title' },
              h('span', null, modeTitle),
              custom ? h('span', { className: 'mb-tag' }, translate('priceSourceCustom')) : null,
              coding ? null : h('span', { className: 'mb-muted', style: { fontWeight: 400, fontSize: '11px' } }, translate('perMillion'))),
            coding
              ? h('p', { className: 'mb-note', style: { margin: 0 } }, translate('codingPlanNote'))
              : official
                ? h(Fragment, null,
                  h(PriceLines, { pricing: shown, translate, showSource: false }),
                  h('p', { className: 'mb-note' }, translate('deepseekSchedule')))
                : h(Fragment, null,
                  h('div', { className: 'mb-price-grid' }, fields),
                  custom ? h('p', { className: 'mb-note' }, translate('customPriceNote')) : null),
            h('p', { className: 'mb-note', style: { margin: 0 } }, translate('priceModeNote')))))
    }

    // ---------------------------------------------------------------------
    // Composer dock cost summary
    // ---------------------------------------------------------------------

    function CostDock({ sessionId, useProjection }) {
      const translate = useT()
      const tokenUsage = useProjection('tokenUsage')
      const revision = tokenUsageRevision(tokenUsage)
      const usage = useSessionUsage(sessionId, revision)
      const catalogSnap = useCatalog()
      const [open, setOpen] = useState(false)
      const [panelPos, setPanelPos] = useState(null)
      const [editingRoute, setEditingRoute] = useState(null)
      const [editPrices, setEditPrices] = useState({ cacheHit: '', cacheMiss: '', output: '' })
      const [savingPrice, setSavingPrice] = useState(false)
      const [priceStatus, setPriceStatus] = useState(null)
      const [turnPage, setTurnPage] = useState(1)
      const triggerRef = useRef(null)
      const panelRef = useRef(null)

      useLayoutEffect(() => {
        if (!open) {
          setPanelPos(null)
          return undefined
        }
        const place = () => {
          const rect = triggerRef.current?.getBoundingClientRect()
          if (rect === undefined) return
          const width = Math.min(660, window.innerWidth - 24)
          const naturalLeft = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))
          // The dock sits near the right edge; shift the whole detail panel left so
          // the bottom-right whale widget cannot cover it.
          const left = Math.max(12, naturalLeft - 120)
          const spaceAbove = rect.top - 12
          const spaceBelow = window.innerHeight - rect.bottom - 12
          const above = spaceAbove > spaceBelow
          const maxHeight = Math.min(430, Math.max(180, above ? spaceAbove : spaceBelow))
          setPanelPos(above
            ? { left, width, bottom: window.innerHeight - rect.top + 8, maxHeight }
            : { left, width, top: rect.bottom + 8, maxHeight })
        }
        place()
        window.addEventListener('resize', place)
        window.addEventListener('scroll', place, true)
        return () => {
          window.removeEventListener('resize', place)
          window.removeEventListener('scroll', place, true)
        }
      }, [open])

      useEffect(() => {
        if (!open) return undefined
        const closeOutside = (event) => {
          if (triggerRef.current?.contains(event.target) === true) return
          if (panelRef.current?.contains(event.target) === true) return
          setOpen(false)
        }
        const closeOnEscape = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          setOpen(false)
          triggerRef.current?.focus()
        }
        document.addEventListener('mousedown', closeOutside)
        document.addEventListener('keydown', closeOnEscape)
        // A dialog must take focus when it opens so keyboard users land inside it.
        panelRef.current?.focus()
        return () => {
          document.removeEventListener('mousedown', closeOutside)
          document.removeEventListener('keydown', closeOnEscape)
        }
      }, [open])

      // Hooks must run on every render, so derive the catalog indexes before any
      // early return; React rejects a different hook count between renders.
      const orderIndex = useMemo(() =>
        new Map((catalogSnap.data?.models ?? []).map((model) => [`${model.provider}\u0000${model.model}`, model.order])),
      [catalogSnap.data])
      const catalogByKey = useMemo(() =>
        new Map((catalogSnap.data?.models ?? []).map((model) => [`${model.provider}\u0000${model.model}`, model])),
      [catalogSnap.data])

      const display = readDisplay(catalogSnap.data)
      if (display.showDock === false) return null

      const data = usage.data
      if (data === null || data === undefined || data.totals?.hasBillable !== true) {
        return null
      }
      const totals = data.totals
      const unpricedRoutes = data.unpricedRoutes ?? []
      const beginRouteEdit = (route) => {
        setEditingRoute(`${route.provider}\u0000${route.model}`)
        setEditPrices({ cacheHit: '', cacheMiss: '', output: '' })
        setPriceStatus(null)
      }
      const saveRoutePrice = async (route) => {
        const pricing = {}
        for (const field of PRICE_FIELDS) {
          const parsed = parsePriceInput(editPrices[field])
          if (parsed === undefined || parsed === null) {
            setPriceStatus({ tone: 'error', text: translate('invalidPrice') })
            return
          }
          pricing[field] = parsed
        }
        setSavingPrice(true)
        setPriceStatus(null)
        try {
          await requestJson('/model-billing/save', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ pricingArchive: [{ provider: route.provider, model: route.model, pricing }] }),
          })
          await ensureCatalog(true)
          setEditingRoute(null)
          setPriceStatus({ tone: 'success', text: translate('priceSaved') })
          await ensureUsage(sessionId, revision, true)
        } catch (error) {
          setPriceStatus({ tone: 'error', text: translate('saveFailed', { message: error instanceof Error ? error.message : String(error) }) })
        } finally {
          setSavingPrice(false)
        }
      }
      const last = [...(data.turns ?? [])].reverse().find((entry) => entry.hasBillable) ?? null
      const totalText = totals.costKnown
        ? `≈ ${formatMoney(totals.cost)}`
        : totals.pricedAttempts > 0 ? `≈ ${formatMoney(totals.cost)}` : translate('pricePlaceholder')
      const lastText = last === null || last === undefined || !last.hasBillable
        ? null
        : last.costKnown ? `≈ ${formatMoney(last.cost)}` : last.pricedAttempts > 0 ? `≈ ${formatMoney(last.cost)}` : translate('pricePlaceholder')
      // Rebuilding the index and scanning the catalog on every render gets
      // expensive on a long session, so both indexes are memoized above.
      const byModel = [...(data.byModel ?? [])].sort((left, right) => {
        const leftKey = left.provider === null ? '' : `${left.provider}\u0000${left.model}`
        const rightKey = right.provider === null ? '' : `${right.provider}\u0000${right.model}`
        return (orderIndex.get(leftKey) ?? Number.MAX_SAFE_INTEGER) - (orderIndex.get(rightKey) ?? Number.MAX_SAFE_INTEGER)
      })

      const modelNameOf = (model) => {
        const catalogRow = model?.provider === null || model?.provider === undefined
          ? undefined
          : catalogByKey.get(`${model.provider}\u0000${model.model}`)
        return catalogRow?.name ?? model?.name ?? model?.model ?? '—'
      }
      const turnModelNames = (turn) => {
        const names = []
        for (const model of turn.models ?? []) {
          const name = modelNameOf(model)
          if (!names.includes(name)) names.push(name)
        }
        return names
      }

      const header = h('thead', null,
        h('tr', null,
          h('th', null, translate('turn')),
          h('th', null, translate('content')),
          h('th', null, translate('time')),
          h('th', null, translate('model')),
          h('th', { className: 'num' }, translate('cost')),
          h('th', { className: 'num' }, translate('tokens')),
          h('th', { className: 'num' }, translate('cacheHit'))))

      const allTurns = [...(data.turns ?? [])].reverse()
      const turnPageCount = Math.max(1, Math.ceil(allTurns.length / TURN_PAGE_SIZE))
      const currentTurnPage = Math.min(Math.max(1, turnPage), turnPageCount)
      const turnRows = allTurns
        .slice((currentTurnPage - 1) * TURN_PAGE_SIZE, currentTurnPage * TURN_PAGE_SIZE)
        .map((turn) => {
        const costText = turn.costKnown
          ? `≈ ${formatMoney(turn.cost)}`
          : turn.pricedAttempts > 0 ? `≈ ${formatMoney(turn.cost)}` : translate('pricePlaceholder')
        const modelNames = turnModelNames(turn)
        const modelText = modelNames.length === 0
          ? '—'
          : modelNames.length === 1 ? modelNames[0] : `${modelNames[0]} +${modelNames.length - 1}`
        const searchTip = turn.inTurnSearches > 0 ? translate('inTurnSearchTip', { count: turn.inTurnSearches }) : null
        return h('tr', { key: turn.turn },
          h('td', null, `#${turn.turn}`),
          h('td', { className: 'mb-turn-preview', title: turn.prompt || turn.preview }, turn.preview || '—'),
          h('td', null, `${timeText(turn.startTime)}–${timeText(turn.endTime)}`),
          h('td', { className: 'mb-turn-model', title: [modelNames.join(' / '), searchTip].filter(Boolean).join(' · ') }, modelText),
          h('td', { className: 'num' }, costText),
          h('td', { className: 'num' }, `${formatTokens(turn.promptTokens)} / ${formatTokens(turn.outputTokens)}`),
          h('td', { className: 'num' }, formatPercent(turn.cacheHit)))
      })

      const turnTable = h('div', { style: { overflowX: 'auto' } },
        h('table', { className: 'mb-table mb-turn-table' }, header, h('tbody', null, turnRows)))

      const commitTurnPage = (raw) => {
        const parsed = Number.parseInt(String(raw).trim(), 10)
        if (!Number.isFinite(parsed)) return
        setTurnPage(Math.min(Math.max(1, parsed), turnPageCount))
      }
      const pageButton = (symbol, label, disabled, target) => h('button', {
        type: 'button',
        className: 'mb-pager-btn',
        'aria-label': label,
        disabled,
        onClick: () => setTurnPage(Math.min(Math.max(1, target), turnPageCount)),
      }, symbol)
      const turnPager = turnPageCount <= 1 ? null : h('div', { className: 'mb-pager' },
        pageButton('«', translate('pageFirst'), currentTurnPage <= 1, 1),
        pageButton('‹', translate('pagePrev'), currentTurnPage <= 1, currentTurnPage - 1),
        h('input', {
          key: `page-${currentTurnPage}`,
          className: 'mb-pager-input',
          type: 'text',
          inputMode: 'numeric',
          defaultValue: String(currentTurnPage),
          'aria-label': translate('pageInput'),
          onKeyDown: (event) => {
            if (event.key !== 'Enter') return
            event.preventDefault()
            commitTurnPage(event.currentTarget.value)
            event.currentTarget.blur()
          },
          onBlur: (event) => commitTurnPage(event.currentTarget.value),
        }),
        h('span', { className: 'mb-pager-total' }, `/ ${turnPageCount}`),
        pageButton('›', translate('pageNext'), currentTurnPage >= turnPageCount, currentTurnPage + 1),
        pageButton('»', translate('pageLast'), currentTurnPage >= turnPageCount, turnPageCount))

      const modelRows = byModel.map((model) => {
        const catalogRow = model.provider === null
          ? undefined
          : catalogByKey.get(`${model.provider}\u0000${model.model}`)
        const modelName = catalogRow === undefined ? model.name : `${catalogRow.providerName} / ${catalogRow.name}`
        return h('tr', { key: `${model.provider}\u0000${model.model}\u0000${model.name}` },
          h('td', null,
            modelName,
            model.isDeepSeek ? h('span', { className: 'mb-tag' }, translate('deepseekTag')) : null),
          h('td', { className: 'num' },
            model.pricedAttempts > 0 ? `≈ ${formatMoney(model.cost)}` : translate('pricePlaceholder')),
          h('td', { className: 'num', style: { color: 'var(--dsw-alias-label-secondary)' } },
            `${formatTokens(model.promptTokens)} / ${formatTokens(model.outputTokens)}`))
      })

      const modelTable = byModel.length === 0
        ? null
        : h('div', { style: { marginTop: '10px' } },
          h('div', { className: 'mb-panel-title', style: { fontSize: '12px', marginBottom: '4px' } }, translate('byModel')),
          h('div', { style: { overflowX: 'auto' } },
            h('table', { className: 'mb-table' }, h('tbody', null, modelRows))))

      const editingRouteRow = editingRoute === null
        ? null
        : unpricedRoutes.find((route) => `${route.provider}\u0000${route.model}` === editingRoute) ?? null
      const routeEditor = editingRouteRow === null
        ? null
        : h('div', { className: 'mb-route-editor' },
          h('span', { className: 'mb-muted' }, `${editingRouteRow.provider} / ${editingRouteRow.model}`),
          ...PRICE_FIELDS.map((field) => h('input', {
            key: field,
            className: 'mb-input',
            inputMode: 'decimal',
            placeholder: translate(PRICE_LABEL_KEYS[field]),
            'aria-label': translate(PRICE_LABEL_KEYS[field]),
            value: editPrices[field],
            onChange: (event) => setEditPrices((current) => ({ ...current, [field]: event.target.value })),
          })),
          h('button', {
            type: 'button',
            className: 'mb-btn mb-btn-primary',
            disabled: savingPrice,
            onClick: () => void saveRoutePrice(editingRouteRow),
          }, savingPrice ? translate('saving') : translate('save')))

      const unpricedTable = unpricedRoutes.length === 0 || display.showUnpricedNotice === false
        ? null
        : h('div', { style: { marginTop: '10px' } },
          h('div', { className: 'mb-panel-title', style: { fontSize: '12px', marginBottom: '4px' } }, translate('unpricedRoutes')),
          h('div', { style: { overflowX: 'auto' } },
            h('table', { className: 'mb-table' },
              h('tbody', null, unpricedRoutes.map((route) => h('tr', { key: `${route.provider}\u0000${route.model}` },
                h('td', null, `${route.provider} / ${route.model}`),
                h('td', { className: 'num' }, String(route.attempts)),
                h('td', { className: 'num', style: { color: 'var(--dsw-alias-label-secondary)' } },
                  `${formatTokens(route.promptTokens)} / ${formatTokens(route.outputTokens)}`),
                h('td', { className: 'num' },
                  h('button', {
                    type: 'button',
                    className: 'mb-btn',
                    onClick: () => beginRouteEdit(route),
                  }, translate('addPrice')))))))),
          routeEditor,
          priceStatus === null ? null : h('div', { className: 'mb-status', 'data-tone': priceStatus.tone, role: 'status' }, priceStatus.text))

      const panelStyle = panelPos === null
        ? { left: 0, top: 0, width: 660, visibility: 'hidden' }
        : {
          left: panelPos.left,
          width: panelPos.width,
          maxHeight: panelPos.maxHeight,
          ...panelPos.top === undefined ? { bottom: panelPos.bottom } : { top: panelPos.top },
        }

      const panel = h('div', {
        ref: panelRef,
        className: 'mb-panel mb-panel-floating',
        style: panelStyle,
        role: 'dialog',
        'aria-modal': true,
        'aria-label': translate('costDetails'),
        tabIndex: -1,
      },
        h('div', { className: 'mb-panel-head' },
          h('span', { className: 'mb-panel-title' }, translate('costDetails')),
          h('span', { className: 'mb-muted' }, translate('sessionTotal')),
          usage.status === 'error'
            ? h('button', {
              type: 'button',
              className: 'mb-btn',
              onClick: () => void ensureUsage(sessionId, revision, true),
            }, translate('retry'))
            : null,
          h('button', {
            type: 'button',
            className: 'mb-panel-close',
            'aria-label': translate('close'),
            title: translate('close'),
            onClick: () => {
              setOpen(false)
              triggerRef.current?.focus()
            },
          }, '×')),
        h('div', { className: 'mb-summary' },
          summaryItem(translate('sessionTotal'), totalText),
          summaryItem(translate('thisTurn'), lastText ?? '—'),
          summaryItem(translate('cacheHit'), formatPercent(totals.cacheHit)),
          summaryItem(translate('tokens'), `${formatTokens(totals.promptTokens)} / ${formatTokens(totals.outputTokens)}`)),
        turnTable,
        turnPager,
        modelTable,
        unpricedTable,
        h('p', { className: 'mb-panel-note' }, translate('estimateNote')),
        totals.toolCost > 0
          ? h('p', { className: 'mb-panel-note' }, translate('webToolNote', {
            amount: formatMoney(totals.toolCost),
            searchBilled: totals.webSearchBilled ?? 0,
            searchCalls: totals.webSearchCalls ?? 0,
            fetchBilled: totals.webFetchBilled ?? 0,
            fetchCalls: totals.webFetchCalls ?? 0,
          }))
          : null,
        totals.inTurnSearches > 0
          ? h('p', { className: 'mb-panel-note' }, translate('inTurnSearchNote', { count: totals.inTurnSearches }))
          : null,
        totals.partial && display.showUnpricedNotice
          ? h('p', { className: 'mb-warn' }, translate('partialNote'))
          : null)

      return h('div', { className: 'mb-dock' },
        h(Style),
        h('button', {
          ref: triggerRef,
          type: 'button',
          className: 'mb-dock-trigger',
          'aria-expanded': open ? 'true' : 'false',
          'aria-haspopup': 'dialog',
          onClick: () => setOpen((value) => !value),
        },
          h('svg', {
            className: 'mb-dock-icon',
            viewBox: '0 0 16 16',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.2,
            'aria-hidden': true,
          },
            h('circle', { cx: 8, cy: 8, r: 5.5 }),
            h('path', { d: 'M8 5v6M6.2 6.8h3.6M6.2 9.2h3.6' })),
          h('span', null, translate('costEstimate')),
          h('span', { className: 'mb-dock-amount' }, totalText),
          lastText === null ? null : h(Fragment, null,
            h('span', { className: 'mb-dock-sep' }, '·'),
            h('span', null, `${translate('thisTurn')} ${lastText}`)),
          totals.partial && display.showUnpricedNotice ? h('span', { className: 'mb-warn', style: { margin: 0 } }, translate('partial')) : null),
        open ? ReactDOM.createPortal(panel, document.body) : null)
    }

    function summaryItem(label, value) {
      return h('div', { className: 'mb-summary-item', key: label },
        h('div', { className: 'mb-summary-key' }, label),
        h('div', { className: 'mb-summary-value' }, value))
    }

    // ---------------------------------------------------------------------
    // Per-turn cost chip
    // ---------------------------------------------------------------------

    function turnModelText(models, translate, showProvider, catalogModels) {
      const findModel = (entry) => {
        if (entry.provider === undefined || entry.model === undefined) return undefined
        return (catalogModels ?? []).find((candidate) => candidate.provider === entry.provider && candidate.model === entry.model)
      }
      const names = (models ?? []).map((entry) => {
        if (entry === undefined || entry === null) return null
        const matched = findModel(entry)
        const modelName = typeof matched?.name === 'string' && matched.name !== ''
          ? matched.name
          : typeof entry.name === 'string' && entry.name !== ''
            ? entry.name
            : typeof entry.model === 'string' && entry.model !== '' ? entry.model : null
        if (modelName === null) return null
        if (!showProvider) return modelName
        const providerName = typeof matched?.providerName === 'string' && matched.providerName !== ''
          ? matched.providerName
          : typeof entry.providerName === 'string' && entry.providerName !== ''
            ? entry.providerName
            : typeof entry.provider === 'string' && entry.provider !== '' ? entry.provider : null
        return providerName === null ? modelName : `${providerName} / ${modelName}`
      }).filter((name) => name !== null)
      if (names.length === 0) return null
      return names.join(translate('listSep'))
    }

    function TurnCost(props) {
      const { turn } = props
      // The turnTail owner hands over the whole folded turn life cycle, not just its number.
      const turnNumber = turn === null || turn === undefined
        ? undefined
        : typeof turn === 'number' ? turn : turn.turn
      const sessionId = props.sessionId
      const useProjection = props.useProjection
      const translate = useT()
      const catalogSnap = useCatalog()
      const display = readDisplay(catalogSnap.data)
      const tokenUsage = typeof useProjection === 'function' ? useProjection('tokenUsage') : undefined
      const revision = tokenUsageRevision(tokenUsage)
      const usage = useSessionUsage(sessionId, revision)
      // The master switch hides the whole chip while the per-field switches keep
      // their saved values, so turning it back on restores the previous layout.
      if (display.showTurnTail === false) return null
      const rows = usage.data?.turns
      const row = (usage.rowsByTurn instanceof Map ? usage.rowsByTurn.get(turnNumber) : undefined) ??
        rows?.find((entry) => entry.turn === turnNumber)
      if (row === undefined) return null
      const costText = row.costKnown
        ? `≈ ${formatMoney(row.cost)}`
        : row.pricedAttempts > 0 ? `≈ ${formatMoney(row.cost)}` : translate('pricePlaceholder')
      const modelText = turnModelText(row.models, translate, display.showProvider === true, catalogSnap.data?.models)
      const label = (key) => display.showLabels ? `${translate(key)} ` : ''
      const parts = []
      if (display.showModels && modelText !== null) {
        parts.push(h('span', { className: 'mb-turn-item', key: 'model' },
          label('model'), h('strong', null, modelText)))
      }
      if (display.showCost) {
        parts.push(h('span', { className: 'mb-turn-item', key: 'cost' },
          label('turnCost'), h('strong', null, costText)))
      }
      const promptTokens = Number.isFinite(row.promptTokens) ? row.promptTokens : 0
      const outputTokens = Number.isFinite(row.outputTokens) ? row.outputTokens : 0
      if (display.showTokens && (promptTokens > 0 || outputTokens > 0)) {
        parts.push(h('span', { className: 'mb-turn-item', key: 'tokens' },
          label('turnTokens'), h('strong', null, `${formatTokens(promptTokens)} / ${formatTokens(outputTokens)}`)))
      }
      if (display.showCacheHit && row.cacheHit !== null && row.cacheHit !== undefined) {
        parts.push(h('span', { className: 'mb-turn-item', key: 'cache' },
          label('cacheHit'), h('strong', null, formatPercent(row.cacheHit))))
      }
      if (row.partial) {
        parts.push(h('span', { className: 'mb-turn-item mb-turn-partial', key: 'partial' }, translate('partialShort')))
      }
      if (parts.length === 0) return null
      return h('span', {
        className: 'mb-turn',
        'data-size': display.fontSize,
        'data-density': display.density,
        'data-weight': display.fontWeight,
      }, parts)
    }

    // ---------------------------------------------------------------------
    // Custom-ordered model picker in the composer seat
    // ---------------------------------------------------------------------

    const MODEL_KEY_SEPARATOR = '\u0000'

    function OrderedModelPicker({ locked, sessionId, useProjection, useSession, useSessions }) {
      const translate = useT()
      const catalogSnap = useCatalog()
      const selectionProjection = useProjection('modelSelection')
      const teamProjection = typeof useProjection === 'function' ? useProjection('agentTeam') : undefined
      // The native toggle hides itself in subagent Sessions by two independent checks;
      // mirror both so the plugin switch can never appear where the native one cannot.
      const addressedChild = typeof useSession === 'function'
        ? useSession((snapshot) => snapshot.subagent !== null)
        : false
      const listedChild = typeof useSessions === 'function'
        ? useSessions((state) => state.byId?.[sessionId]?.origin === 'subagent')
        : false
      const agentTeams = useAgentTeamsRemote()
      const [teamPending, setTeamPending] = useState(false)
      const [teamConfirm, setTeamConfirm] = useState(false)
      const [teamTip, setTeamTip] = useState(false)
      const [teamTipPos, setTeamTipPos] = useState(null)
      const teamTipTimer = useRef(null)
      const teamInfoRef = useRef(null)
      const directoryRevision = useModelDirectoriesRevision()
      const [directoryTick, setDirectoryTick] = useState(0)
      const directory = useMemo(() => {
        if (modelDirectories === undefined || sessionId === undefined) return null
        try {
          return modelDirectories.directoryFor(sessionId)
        } catch {
          return null
        }
      }, [sessionId, directoryRevision, directoryTick])

      const [state, setState] = useState(null)
      const [open, setOpen] = useState(false)
      const [query, setQuery] = useState('')
      const [selecting, setSelecting] = useState(false)
      // The route being submitted, so its row can show a pending spinner, and a
      // transient rejection message that must not push the list around.
      const [pending, setPending] = useState(null)
      const [toast, setToast] = useState(null)
      const [menuPos, setMenuPos] = useState(null)
      // Roving cursor for arrow-key navigation inside the model list.
      const [activeIndex, setActiveIndex] = useState(0)
      const rootRef = useRef(null)
      const triggerRef = useRef(null)
      const menuRef = useRef(null)
      const searchRef = useRef(null)
      const id = useId()

      useEffect(() => {
        if (directory === null) {
          setState(null)
          return undefined
        }
        const sync = () => setState(directory.store.getSnapshot())
        sync()
        const unsubscribe = directory.store.subscribe(sync)
        directory.load().catch(() => {})
        return unsubscribe
      }, [directory])

      useEffect(() => {
        if (directory !== null || directoryTick >= 20) return undefined
        const timer = setTimeout(() => setDirectoryTick((value) => value + 1), 300)
        return () => clearTimeout(timer)
      }, [directory, directoryTick])

      useEffect(() => {
        if (!open) return undefined
        const closeOutside = (event) => {
          if (rootRef.current?.contains(event.target) === true) return
          if (menuRef.current?.contains(event.target) === true) return
          setOpen(false)
        }
        document.addEventListener('mousedown', closeOutside)
        return () => document.removeEventListener('mousedown', closeOutside)
      }, [open])

      useEffect(() => {
        if (!open) {
          setQuery('')
          setTeamConfirm(false)
          // A pending hover timer must not resurrect the tooltip over a closed menu.
          if (teamTipTimer.current !== null) {
            clearTimeout(teamTipTimer.current)
            teamTipTimer.current = null
          }
          setTeamTip(false)
          return undefined
        }
        const closeOnEscape = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          // The confirmation sits inside this menu, so Escape backs out of it first.
          if (teamConfirm) {
            setTeamConfirm(false)
            return
          }
          setOpen(false)
          queueMicrotask(() => triggerRef.current?.focus())
        }
        document.addEventListener('keydown', closeOnEscape)
        return () => document.removeEventListener('keydown', closeOnEscape)
      }, [open, teamConfirm])

      useEffect(() => {
        if (locked && open) setOpen(false)
      }, [locked, open])

      // A rejection toast clears itself; the menu is not blocked while it shows.
      useEffect(() => {
        if (toast === null) return undefined
        const timer = setTimeout(() => setToast(null), 4200)
        return () => clearTimeout(timer)
      }, [toast])

      const rank = useMemo(() => {
        const map = new Map()
        for (const model of catalogSnap.data?.models ?? []) {
          map.set(`${model.provider}${MODEL_KEY_SEPARATOR}${model.model}`, model.order)
        }
        return map
      }, [catalogSnap.data])

      const priceByKey = useMemo(() => {
        const map = new Map()
        for (const model of catalogSnap.data?.models ?? []) {
          map.set(`${model.provider}${MODEL_KEY_SEPARATOR}${model.model}`, model.pricing)
        }
        return map
      }, [catalogSnap.data])

      const effortByKey = useMemo(() => {
        const map = new Map()
        for (const model of catalogSnap.data?.models ?? []) {
          if (typeof model.effort === 'string' && model.effort !== '') {
            map.set(`${model.provider}${MODEL_KEY_SEPARATOR}${model.model}`, model.effort)
          }
        }
        return map
      }, [catalogSnap.data])

      const groups = state?.groups
      const catalogModels = catalogSnap.data?.models
      const entries = useMemo(() => {
        if (Array.isArray(groups) && groups.length > 0) {
          const list = []
          for (const [groupIndex, group] of groups.entries()) {
            for (const [modelIndex, model] of group.models.entries()) {
              list.push({ group, model, groupIndex, modelIndex })
            }
          }
          list.sort((left, right) => {
            const leftRank = rank.get(`${left.group.id}${MODEL_KEY_SEPARATOR}${left.model.id}`) ?? Number.MAX_SAFE_INTEGER
            const rightRank = rank.get(`${right.group.id}${MODEL_KEY_SEPARATOR}${right.model.id}`) ?? Number.MAX_SAFE_INTEGER
            return leftRank - rightRank || left.groupIndex - right.groupIndex || left.modelIndex - right.modelIndex
          })
          return list
        }
        return (catalogModels ?? []).map((model, index) => ({
          group: { id: model.provider, name: model.providerName },
          model: {
            id: model.model,
            name: model.name,
            ...(model.reasoning === undefined ? {} : { reasoning: model.reasoning }),
          },
          groupIndex: model.order ?? index,
          modelIndex: index,
        }))
      }, [groups, catalogModels, rank])

      const projected = selectionProjection?.next ?? selectionProjection?.lastUsed ?? null
      const current = state?.current ?? projected
      const currentEntry = current === null
        ? undefined
        : entries.find((entry) => entry.group.id === current.provider && entry.model.id === current.model)
      // Hidden models stay configured (prices, estimates) but leave the menu. The
      // selected route is the exception: it must remain listed so the checkmark
      // has a row to sit on.
      const visibleEntries = useMemo(() => {
        const hidden = new Set()
        for (const model of catalogModels ?? []) {
          if (model.hidden === true) hidden.add(`${model.provider}${MODEL_KEY_SEPARATOR}${model.model}`)
        }
        if (hidden.size === 0) return entries
        return entries.filter((entry) => {
          const key = `${entry.group.id}${MODEL_KEY_SEPARATOR}${entry.model.id}`
          if (!hidden.has(key)) return true
          return current !== null && current?.provider === entry.group.id && current?.model === entry.model.id
        })
      }, [entries, catalogModels, current])
      const currentCatalog = current === null
        ? undefined
        : (catalogModels ?? []).find((model) => model.provider === current.provider && model.model === current.model)
      const currentReasoning = currentEntry?.model.reasoning
      const effectiveEffort = current?.reasoningEffort ?? currentReasoning?.defaultEffort
      const foundEffort = currentReasoning === undefined
        ? undefined
        : currentReasoning.efforts.find((effort) => effort.id === effectiveEffort)
      const effortLabel = current === null
        ? undefined
        : currentReasoning === undefined
          ? state?.retainedEffort
          : effectiveEffort === undefined
            ? translate('providerDefault')
            : foundEffort === undefined ? effectiveEffort : effortOptionName(translate, foundEffort)
      const offeredEfforts = visibleEfforts(
        currentReasoning?.efforts,
        currentEntry?.group?.id,
        effectiveEffort ?? currentReasoning?.defaultEffort,
      )
      // `auto` is a scheduling hint rather than a fixed level, so it sits first.
      const effortChoices = currentReasoning === undefined
        ? []
        : [
          ...(currentReasoning.defaultEffort === undefined
            ? [{ key: 'provider-default', effort: undefined, label: translate('providerDefault') }]
            : []),
          ...[...offeredEfforts]
            .sort((a, b) => (a.id === 'auto' ? -1 : 0) - (b.id === 'auto' ? -1 : 0))
            .map((effort) => ({
              key: `effort:${effort.id}`,
              effort: effort.id,
              label: effortOptionName(translate, effort),
            })),
        ]

      const showSearch = visibleEntries.length > 4
      const term = query.trim().toLowerCase()
      const filtered = useMemo(() => {
        if (term === '') return visibleEntries
        return visibleEntries.filter((entry) => `${entry.model.name} ${entry.group.name}`.toLowerCase().includes(term))
      }, [visibleEntries, term])
      // Keep the roving cursor inside the visible list; a shrunk search result
      // must not leave the index pointing past the end.
      const active = filtered.length === 0 ? -1 : Math.min(Math.max(activeIndex, 0), filtered.length - 1)

      useLayoutEffect(() => {
        if (!open) {
          setMenuPos(null)
          return undefined
        }
        const place = () => {
          const rect = triggerRef.current?.getBoundingClientRect()
          if (rect === undefined) return
          const width = Math.min(360, window.innerWidth - 24)
          const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))
          const spaceAbove = rect.top - 12
          const spaceBelow = window.innerHeight - rect.bottom - 12
          const openBelow = spaceBelow > spaceAbove
          const maxHeight = Math.min(480, Math.max(160, openBelow ? spaceBelow : spaceAbove))
          setMenuPos(openBelow
            ? { left, top: rect.bottom + 8, width, maxHeight }
            : { left, bottom: window.innerHeight - rect.top + 8, width, maxHeight })
        }
        place()
        window.addEventListener('scroll', place, true)
        window.addEventListener('resize', place)
        return () => {
          window.removeEventListener('scroll', place, true)
          window.removeEventListener('resize', place)
        }
      }, [open, filtered.length, state?.status])

      useEffect(() => {
        if (!open) return undefined
        const timer = setTimeout(() => {
          if (showSearch) {
            searchRef.current?.focus()
            return
          }
          const rows = menuRef.current?.querySelectorAll('.mb-picker-row')
          const target = rows?.[active]
          if (target instanceof HTMLElement) target.focus()
        }, 0)
        return () => clearTimeout(timer)
        // Focus follows the roving cursor so arrow keys keep focus on the active row.
      }, [open, showSearch, active])

      const loading = catalogSnap.data === null && (state === null || state.status === 'loading')
      const busy = selecting || state?.status === 'selecting'
      const currentName = currentEntry?.model.name ?? currentCatalog?.name
      const triggerModel = currentName ?? (loading ? translate('loadingModels') : translate('chooseModel'))
      const triggerAria = effortLabel === undefined ? triggerModel : `${triggerModel} · ${effortLabel}`

      const close = (restoreFocus) => {
        setOpen(false)
        setQuery('')
        setToast(null)
        if (restoreFocus) queueMicrotask(() => triggerRef.current?.focus())
      }

      const submit = async (selection) => {
        if (busy) return
        setSelecting(true)
        setToast(null)
        setPending(selection)
        try {
          const result = directory !== null
            ? await directory.select(selection)
            : await requestJson('/model-billing/select', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ sessionId, ...selection }),
            })
          if (result?.ok === false) {
            // A refusal is a toast: the list stays where the user left it.
            setToast(result.error?.message ?? translate('pickerEmpty'))
            return
          }
          close(true)
        } catch (error) {
          setToast(error instanceof Error ? error.message : String(error))
        } finally {
          setSelecting(false)
          setPending(null)
        }
      }

      const chooseModel = (entry) => {
        if (current?.provider === entry.group.id && current?.model === entry.model.id) {
          close(true)
          return
        }
        // A saved default rides along only while this model still offers that effort.
        const effort = effortByKey.get(`${entry.group.id}${MODEL_KEY_SEPARATOR}${entry.model.id}`)
        const usable = effort !== undefined && Array.isArray(entry.model.reasoning?.efforts)
          && entry.model.reasoning.efforts.some((item) => item.id === effort) === true
        void submit({
          provider: entry.group.id,
          model: entry.model.id,
          ...usable ? { reasoningEffort: effort } : {},
        })
      }

      const chooseEffort = (effort) => {
        if (current === null) return
        if (effectiveEffort === effort) {
          close(true)
          return
        }
        void submit({
          provider: current.provider,
          model: current.model,
          ...effort === undefined ? {} : { reasoningEffort: effort },
        })
      }

      const toggle = () => {
        if (open) {
          close(true)
          return
        }
        setToast(null)
        setTeamConfirm(false)
        // Open the cursor on the row the user is already using, when there is one.
        const selectedAt = filtered.findIndex((entry) => entry.group.id === current?.provider && entry.model.id === current?.model)
        setActiveIndex(selectedAt < 0 ? 0 : selectedAt)
        setOpen(true)
        if (directory !== null) directory.load().catch(() => {})
      }

      // Agent Teams lives on the root Session projection; subagent Sessions have none.
      const showTeamRow = agentTeams !== null && teamProjection !== undefined && sessionId !== undefined
        && !addressedChild && !listedChild
      const teamEnabled = teamProjection?.enabled === true
      const teamLocked = locked === true || selectionProjection === undefined
      // The native switch answers a hover with the shared description tooltip, so the
      // plugin row does the same instead of relying on a bare title attribute. The tip
      // is portalled to the body: the menu clips its children, the tip must escape it.
      const placeTeamTip = () => {
        const rect = teamInfoRef.current?.getBoundingClientRect()
        if (rect === undefined) {
          setTeamTipPos(null)
          return
        }
        setTeamTipPos({
          left: rect.right,
          top: rect.top - 7,
          maxWidth: Math.max(160, Math.min(300, rect.right - 8)),
        })
      }
      const showTeamTip = () => {
        if (teamTipTimer.current !== null) clearTimeout(teamTipTimer.current)
        teamTipTimer.current = setTimeout(() => {
          teamTipTimer.current = null
          placeTeamTip()
          setTeamTip(true)
        }, 300)
      }
      const hideTeamTip = () => {
        if (teamTipTimer.current !== null) {
          clearTimeout(teamTipTimer.current)
          teamTipTimer.current = null
        }
        setTeamTip(false)
      }
      // The native info button also opens the tooltip on click, so a pointer user can
      // read it without holding still over an 11px target.
      const onTeamInfoClick = () => {
        if (teamTipTimer.current !== null) {
          clearTimeout(teamTipTimer.current)
          teamTipTimer.current = null
        }
        if (teamTip) {
          setTeamTip(false)
          return
        }
        placeTeamTip()
        setTeamTip(true)
      }
      const applyTeamMode = (enabled) => {
        if (agentTeams === null || sessionId === undefined || teamPending) return
        setTeamPending(true)
        void Promise.resolve(agentTeams.setEnabled(sessionId, enabled)).then((result) => {
          setTeamConfirm(false)
          // The native menu is gone by the time its confirmation is answered, so the
          // plugin closes the menu once a disable has actually been saved.
          if (enabled === false) setOpen(false)
          if (result !== undefined && result !== null && result.ok === false) {
            setToast(translate('teamFailed', { message: result.error?.message ?? '' }))
          }
        }, (error) => {
          setTeamConfirm(false)
          setToast(translate('teamFailed', { message: error?.message ?? String(error) }))
        }).finally(() => {
          setTeamPending(false)
        })
      }
      const onTeamToggle = () => {
        if (teamPending || teamLocked) return
        if (!teamEnabled) {
          applyTeamMode(true)
          return
        }
        // The native menu asks before it drops teamwork once a model already ran
        // in this Session; mirror that so nothing is torn down by a stray click.
        if (selectionProjection !== undefined && selectionProjection !== null && selectionProjection.lastUsed !== null) {
          setTeamConfirm(true)
          return
        }
        applyTeamMode(false)
      }

      const menuStyle = menuPos === null
        ? { left: 0, top: 0, width: 360, visibility: 'hidden' }
        : {
          left: menuPos.left,
          width: menuPos.width,
          maxHeight: menuPos.maxHeight,
          ...menuPos.top === undefined ? { bottom: menuPos.bottom } : { top: menuPos.top },
        }

      // Arrow keys move a roving cursor through the list. Enter and Space are
      // left to the focused row itself, so a <button> keeps its native
      // activation and the menu never fires the choice twice.
      const focusRow = (index) => {
        const rows = menuRef.current?.querySelectorAll('.mb-picker-row')
        const target = rows?.[index]
        if (target instanceof HTMLElement) target.focus()
      }
      const moveActive = (delta) => {
        if (filtered.length === 0) return
        const next = Math.min(Math.max(active + delta, 0), filtered.length - 1)
        setActiveIndex(next)
        focusRow(next)
      }
      const onMenuKeyDown = (event) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          moveActive(1)
          return
        }
        if (event.key === 'ArrowUp') {
          event.preventDefault()
          moveActive(-1)
          return
        }
        if (event.key === 'Home') {
          event.preventDefault()
          if (filtered.length === 0) return
          setActiveIndex(0)
          focusRow(0)
          return
        }
        if (event.key === 'End') {
          event.preventDefault()
          const last = filtered.length - 1
          if (last < 0) return
          setActiveIndex(last)
          focusRow(last)
        }
      }

      const menu = h('div', {
        ref: menuRef,
        id: `${id}-menu`,
        className: 'mb-picker-menu',
        style: menuStyle,
        role: 'dialog',
        'aria-label': translate('pickerAria'),
        onKeyDown: onMenuKeyDown,
      },
        showSearch ? h('input', {
          ref: searchRef,
          className: 'mb-picker-search',
          type: 'search',
          value: query,
          placeholder: translate('searchModel'),
          'aria-label': translate('searchModel'),
          onChange: (event) => {
            setQuery(event.target.value)
            // A shorter result list must not leave the cursor on a removed row.
            setActiveIndex(0)
          },
          onKeyDown: (event) => {
            // Enter picks the highlighted row; a downward arrow steps into the list.
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              moveActive(1)
              return
            }
            if (event.key !== 'Enter' || filtered.length === 0 || busy) return
            event.preventDefault()
            chooseModel(filtered[active])
          },
        }) : null,
        h('div', { className: 'mb-picker-list', role: 'menu' },
          filtered.length === 0
            ? h('div', { className: 'mb-picker-empty' }, term === '' ? translate('pickerEmpty') : translate('noMatch'))
            : filtered.map((entry, index) => {
              const selected = current?.provider === entry.group.id && current?.model === entry.model.id
              const previous = filtered[index - 1]
              const showGroup = previous === undefined || previous.group.id !== entry.group.id
              const price = priceByKey.get(`${entry.group.id}${MODEL_KEY_SEPARATOR}${entry.model.id}`)
              return h(Fragment, { key: `${entry.group.id}${MODEL_KEY_SEPARATOR}${entry.model.id}` },
                showGroup ? h('div', { className: 'mb-picker-group' }, entry.group.name) : null,
                h('button', {
                  type: 'button',
                  role: 'menuitemradio',
                  className: 'mb-picker-row',
                  'aria-checked': selected ? 'true' : 'false',
                  title: entry.model.name,
                  // Roving tabindex: only the cursor row is reachable by Tab.
                  tabIndex: index === active ? 0 : -1,
                  disabled: busy,
                  onClick: () => chooseModel(entry),
                },
                  h('span', { className: 'mb-picker-option-copy' },
                    h('span', { className: 'mb-picker-model' }, entry.model.name),
                    h(PriceLines, { pricing: price, translate })),
                  h('span', { className: 'mb-picker-check' },
                    pending !== null && pending.provider === entry.group.id && pending.model === entry.model.id
                      ? h('span', { className: 'mb-picker-dot', 'aria-hidden': true })
                      : selected
                        ? h('svg', {
                          viewBox: '0 0 16 16',
                          width: 14,
                          height: 14,
                          fill: 'none',
                          stroke: 'currentColor',
                          strokeWidth: 1.7,
                          'aria-hidden': true,
                        },
                          h('path', { d: 'M3.5 8.5l3 3 6-7' }))
                        : null)))
            })),
        effortChoices.length === 0 ? null : h(Fragment, null,
          h('div', { className: 'mb-picker-divider' }),
          h('div', { className: 'mb-picker-efforts' },
            h('span', { className: 'mb-picker-efforts-label' }, translate('reasoningEffort')),
            effortChoices.map((choice) => h('button', {
              type: 'button',
              key: choice.key,
              className: 'mb-picker-chip',
              'aria-pressed': effectiveEffort === choice.effort ? 'true' : 'false',
              disabled: busy,
              onClick: () => chooseEffort(choice.effort),
            }, choice.label)))),
        showTeamRow ? h(Fragment, null,
          h('div', { className: 'mb-picker-divider' }),
          teamConfirm
            ? h('div', { className: 'mb-team-confirm' },
              h('span', { className: 'mb-team-confirm-title' }, translate('teamOffTitle')),
              h('span', { className: 'mb-team-confirm-text' }, translate('teamOffDesc')),
              h('span', { className: 'mb-team-confirm-warn' }, translate('teamOffWarn')),
              h('div', { className: 'mb-team-confirm-actions' },
                h('button', {
                  type: 'button',
                  className: 'mb-btn',
                  disabled: teamPending,
                  onClick: () => setTeamConfirm(false),
                }, translate('teamCancel')),
                h('button', {
                  type: 'button',
                  className: 'mb-btn mb-btn-primary',
                  disabled: teamPending,
                  onClick: () => applyTeamMode(false),
                }, translate('teamOffConfirmAction'))))
            : h('div', { className: 'mb-team-row' },
              h('span', { className: 'mb-team-label' },
                h('span', null, translate('teamLabel')),
                h('span', { className: 'mb-team-info-wrap' },
                  h('button', {
                    ref: teamInfoRef,
                    type: 'button',
                    className: 'mb-team-info',
                    'aria-label': translate('teamInfoLabel'),
                    'aria-expanded': teamTip ? 'true' : 'false',
                    onMouseEnter: showTeamTip,
                    onMouseLeave: hideTeamTip,
                    onFocus: showTeamTip,
                    onBlur: hideTeamTip,
                    onClick: onTeamInfoClick,
                  }, h('svg', {
                    width: 11,
                    height: 11,
                    viewBox: '0 0 16 16',
                    'aria-hidden': 'true',
                  },
                    h('circle', {
                      cx: 8, cy: 8, r: 6.5, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4,
                    }),
                    h('path', {
                      d: 'M8 7.1v4.1', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round',
                    }),
                    h('circle', { cx: 8, cy: 4.7, r: 0.95, fill: 'currentColor' }))),
                  teamTip && teamTipPos !== null
                    ? ReactDOM.createPortal(h('div', {
                      className: 'mb-team-tip',
                      role: 'tooltip',
                      style: {
                        left: `${teamTipPos.left}px`,
                        top: `${teamTipPos.top}px`,
                        maxWidth: `${teamTipPos.maxWidth}px`,
                      },
                    }, translate('teamHint')), document.body)
                    : null)),
              h('button', {
                type: 'button',
                role: 'switch',
                className: 'mb-switch mb-team-switch',
                'aria-checked': teamEnabled ? 'true' : 'false',
                'aria-label': translate('teamLabel'),
                disabled: teamPending || busy || teamLocked,
                onClick: onTeamToggle,
              }))) : null,
        busy ? h('div', { className: 'mb-picker-status' }, translate('switching')) : null,
        toast === null ? null : h('div', { className: 'mb-picker-toast', role: 'status', 'aria-live': 'polite' }, toast),
        state?.status === 'error'
          ? h('div', { className: 'mb-picker-error' }, state.error)
          : null,
        state?.status === 'error'
          ? h('button', {
            type: 'button',
            className: 'mb-btn mb-picker-retry',
            onClick: () => {
              directory.load().catch(() => {})
            },
          }, translate('pickerRetry'))
          : null)

      return h('div', {
        className: 'mb-picker',
        ref: rootRef,
      },
        h(Style),
        h('button', {
          ref: triggerRef,
          type: 'button',
          className: 'mb-picker-trigger',
          disabled: locked,
          'aria-label': triggerAria,
          'aria-haspopup': 'menu',
          'aria-controls': open ? `${id}-menu` : undefined,
          'aria-expanded': open ? 'true' : 'false',
          'aria-busy': busy ? 'true' : undefined,
          title: triggerAria,
          onClick: toggle,
        },
          h('svg', {
            viewBox: '0 0 16 16',
            width: 14,
            height: 14,
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.3,
            'aria-hidden': true,
            className: 'mb-picker-icon',
          },
            h('rect', { x: 2, y: 3, width: 12, height: 10, rx: 2 }),
            h('path', { d: 'M2 6.5h12M6 6.5V13' })),
          h('span', { className: 'mb-picker-name' }, triggerModel),
          effortLabel === undefined ? null : h('span', { className: 'mb-picker-trigger-effort' }, effortLabel),
          h('svg', {
            className: open ? 'mb-picker-chevron mb-picker-chevron-open' : 'mb-picker-chevron',
            viewBox: '0 0 16 16',
            width: 14,
            height: 14,
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.5,
            'aria-hidden': true,
          },
            h('path', { d: 'M4 6l4 4 4-4' }))),
        open ? ReactDOM.createPortal(menu, document.body) : null)
    }

    function ModelPickerSeat(props) {
      const catalogSnap = useCatalog()
      // Take over only while we hold a usable catalog. On a fetch error or an
      // in-flight load, return null so the built-in picker keeps working
      // instead of leaving the user with no way to change models.
      if (catalogSnap.status !== 'ready') return null
      const display = readDisplay(catalogSnap.data)
      if (!display.takeoverPicker) return null
      return h(OrderedModelPicker, props)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        localeService = ctx.get('locale')
        publishModelDirectories(ctx.get('modelDirectories'))
        // Agent Teams is optional: without its remote the teamwork row stays hidden.
        ctx.inject(['remote', 'remote:agentTeams'], (scope) => {
          publishAgentTeams(scope.remote.agentTeams)
          return () => {
            publishAgentTeams(null)
          }
        })
        ctx.inject(['modelDirectories'], (scope) => {
          publishModelDirectories(scope.modelDirectories)
          let seat = null
          const takeoverEnabled = () => catalog.snap.status === 'ready' && readDisplay(catalog.snap.data).takeoverPicker !== false
          const syncSeat = () => {
            if (takeoverEnabled()) {
              if (seat === null) {
                seat = scope.slots.register({
                  name: 'conversation.input.model',
                  priority: -1,
                }, ModelPickerSeat)
              }
              return
            }
            if (seat !== null) {
              seat()
              seat = null
            }
          }
          scope.slots.inject('conversation.input.model', () => {
            const unsubscribe = subscribeCatalog(syncSeat)
            syncSeat()
            return () => {
              unsubscribe()
              if (seat !== null) {
                seat()
                seat = null
              }
            }
          })
        })

        void ensureCatalog()
        watchCatalogEvents(ctx)

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'model-billing',
          // Native sections run -10..20 (account, general, models, plugins,
          // agent presets); third-party pages start at 25 so they sit below
          // the native group instead of splitting it.
          order: 25,
          label: () => t('nav'),
        }, SettingsSection))

        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'model-billing-cost',
          order: 2,
        }, CostDock))

        ctx.slots.inject('conversation.chat.turnTail', () => ctx.slots.register({
          name: 'conversation.chat.turnTail',
          id: 'model-billing-turn',
          order: 30,
        }, TurnCost))
      },
    }
  },
})
