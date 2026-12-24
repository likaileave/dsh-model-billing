# Changelog

## [0.8.1] - 2026-12-24

### 变更

- 适配 DSH `0.4.0-alpha.1`。

### Changed

- Adapted to DSH `0.4.0-alpha.1`.

## [0.8.0] - 2026-12-12

### 变更

- 适配 DSH `0.3.0-alpha.1`。

### Changed

- Adapted to DSH `0.3.0-alpha.1`.

## [0.7.0] - 2026-12-07

### 新增

- 每个模型的价格来源改为四选一：「自定义三档价格」「DeepSeek V4.1 Flash 官方价」「DeepSeek V4 Pro 官方价」「Coding Plan（不计费）」。两个官方价使用插件内置的峰谷表，按北京时间自动切换；Coding Plan 的用量照常计入 token，费用恒为 0，也不计为未定价。

### 变更

- 旧版本对第三方模型标记的「采用官方价」在首次加载时自动迁移为「DeepSeek V4.1 Flash 官方价」；DeepSeek 官方提供方的模型按各自价格表迁移为对应模式，无需重新设置。
- 切换价格来源时保留模型原有的三档数字，切回「自定义三档价格」可继续编辑。

### 修复

- DeepSeek 官方账号与官方 API 的模型不再列出「Off」档，与原生模型选择器一致；若 Off 正是当前生效的档位，仍保留这一项。

### Added

- A model's price source is now one of four choices: three custom prices, the DeepSeek V4.1 Flash official price, the DeepSeek V4 Pro official price, or Coding Plan (not billed). The two official prices use the plugin's built-in peak and off-peak tables and switch with Beijing time; Coding Plan still counts tokens but never costs anything and is never reported as unpriced.

### Changed

- The old "official price" flag on third-party models is migrated to the DeepSeek V4.1 Flash official price on first load; models on DeepSeek's own provider migrate to the table that matches them, so nothing has to be re-entered.
- Switching the price source keeps the model's three flat numbers, so switching back to custom prices continues from them.

### Fixed

- Models on the DeepSeek account and official API providers no longer list an "Off" level, matching the native model picker; Off stays listed when it is the level in effect.

## [0.6.0] - 2026-12-01

### 新增

- 每轮费用明细可以翻页：每页 20 轮，底部有首页、上一页、页码输入框、下一页、末页；不足两页时不显示翻页条。
- 每个模型可以设置默认推理强度：在「设置 → 模型与费用」的模型卡里选择「跟随模型默认」或一个具体档位。用模型选择器切到该模型时自动使用该强度；模型不再提供该档位时不下发。已失效的档位会标注并保留，方便改选。
- 轮次表「内容」列悬停可查看该轮第一条用户消息的完整内容，单元格仍只显示前 36 个字符。

### 变更

- 支持 `dsh-thinking-levels` 的 `auto` 强度：设置页与模型选择器把它显示为「Auto」并排在最前；未安装该插件时该档位不会出现。

### 修复

- 在设置里新增模型后，本插件的设置页与模型选择器不再需要重启 DSH 才能看到：模型目录会随 DSH 的模型、适配器、设置与凭据变更自动刷新，连续多次变更合并为一次请求，并绕过 Host 的 60 秒缓存。

### Added

- The per-turn cost table is paged: 20 turns per page, with first, previous, a page-number field, next and last controls; the pager stays hidden while everything fits on one page.
- Every model can carry a default reasoning effort: choose "Follow the model default" or a specific level in Settings → Models & Cost. Switching to that model from the picker applies it, and nothing is sent when the model no longer offers that level. A stale level is labelled and kept so it can be changed.
- Hovering a turn's content cell shows the full first user message of that turn; the cell itself still shows the first 36 characters.

### Changed

- `dsh-thinking-levels`' `auto` level is supported: Settings and the picker show it as "Auto" and place it first; without that plugin the level is not offered.

### Fixed

- A model added in Settings no longer needs a DSH restart before this plugin's settings page and picker show it: the catalog refreshes when DSH's models, adapters, settings or credentials change, bursts of changes collapse into one request, and the Host's 60-second cache is bypassed.

## [0.5.0] - 2026-11-27

### 新增

- 模型位次可以直接输入：设置页每个模型行左侧的序号改为输入框，填入目标位次后按回车或离开输入框即移动。新增「插入方式」下拉，可选择「排在填的位次」或「排在填的位次之后」，结果与模型原来在第几位无关；↑ / ↓ 仍可微调。
- 模型可以隐藏：每个模型行新增隐藏开关。隐藏的模型不再出现在模型选择器中，价格与费用估算照常计算；正在使用的模型仍保留在选择器里。隐藏不会删除配置。
- 历史价格新增「全部清空」。
- 设置改为自动保存：停止修改后自动提交，页首标明会自动保存，不再有手动保存与撤销按钮。

### 修复

- 删除历史价格行后不再回弹：服务端按提交的完整清单替换历史价格，删掉的行刷新后不会重新出现。

### Added

- Model positions are now editable: the number at the left of each row is an input, so typing a target position and pressing Enter (or leaving the field) moves the model. A new "Insert as" choice places it at that position or one below, independent of where it came from; the arrows still nudge.
- Models can be hidden: each row has a hide switch. Hidden models leave the model picker while prices and estimates keep counting them, and the model in use stays listed. Hiding never deletes the configuration.
- Historical prices gained a "Clear all" action.
- Settings save automatically: edits are submitted after you stop making them, the page says so, and the manual save and discard buttons are gone.

### Fixed

- Removed historical-price rows stay removed: the host replaces the stored book with the submitted list, so a deleted row no longer reappears after reloading.

## [0.4.0] - 2026-11-25

### 新增

- 模型选择器新增「启用智能体团队协作」开关：位置在推理强度下方，行为与 DSH 内置开关一致——子代理会话不显示，关闭时先弹出同一份警告确认，写入失败时沿用原生提示文案。
- 费用明细新增「回合内联网搜索」次数：模型在回合内自行联网搜索时逐次计数。这类搜索由 DeepSeek 并入上下文按 token 计费，会话日志里只有辅助请求、没有它的用量，因此只计次数、不计金额。

### Added

- The model picker now carries the "Enable agent teamwork" switch below the reasoning effort rows. It behaves like the built-in switch: hidden for subagent sessions, the same disable warning before turning it off, and the native failure message when the write is rejected.
- The cost detail now counts in-turn web searches: each search the model runs inside a turn is counted. DeepSeek bills those as model tokens, and the session log holds the auxiliary request without its usage, so they are counted but not priced.

## [0.3.5] - 2026-11-23

### 变更

- 模型回合内的联网搜索（`deepseek-official`）不再计按次费：DeepSeek 自 2026-11-18 12:00 北京时间起把回合内的服务端搜索并入上下文按 token 计费；独立的 `deepseek-search-api` / `deepseek-fetch-api` 仍按 ¥5 / 1,000 次成功请求计次，费用明细里的搜索、抓取次数只统计这两者。
- 内置峰谷价表纳入 2027 年法定节假日：`DEEPSEEK_HOLIDAYS` 现在覆盖 2026–2027 年，2027 年的元旦、春节、清明、劳动节、端午、中秋、国庆都按空闲价计算。

### Changed

- In-turn web search (`deepseek-official`) no longer adds a per-request fee: since 2026-11-18 12:00 Beijing time DeepSeek bills the server-side search of a model turn as model tokens. The standalone `deepseek-search-api` / `deepseek-fetch-api` providers are still charged at ¥5 per 1,000 successful requests, and the detail panel counts only those.
- The built-in peak/off-peak table now covers 2027 as well as 2026: `DEEPSEEK_HOLIDAYS` includes the 2027 New Year, Spring Festival, Qingming, Labour Day, Dragon Boat, Mid-Autumn and National Day closures, all priced off-peak.

## [0.3.4] - 2026-11-15

### 修复

- 服务端联网搜索的按次费不再漏计：DeepSeek 原生搜索（`deepseek-official`）现在按每次成功的搜索工具调用计入 ≥¥0.005，费用栏同步标注为下限。

### Fixed

- Per-request fees for server-side web search are no longer missed: DeepSeek's built-in search (`deepseek-official`) is now charged at ≥¥0.005 per successful search tool call, and the fee line marks the value as a floor.

## [0.3.3] - 2026-11-12

### 变更

- 设置页按新的视觉语言重构：顶部图标与说明、分组卡片、行内开关与下拉控件；设置项与保存方式不变。

### Changed

- The settings page now follows the new visual language: a header icon and intro, grouped cards, and inline switches and selects. The available settings and how they are saved are unchanged.

## [0.3.2] - 2026-11-05

### 变更

- 费用统计改为读取 Session 投影，不再调用已弃用的同步会话事件读取接口（DSH 0.2.2 起标记弃用，后续大版本可能移除）；费用数字与直接折叠会话日志的结果一致。
- 切换模型或推理强度被拒绝时，改为菜单内浮层提示并自动消失，菜单不再因错误信息被撑高；模型目录本身加载失败时仍保留内联错误与「重新加载」按钮。

### Changed

- Cost estimation now reads a Session projection instead of the deprecated synchronous session-event readers (deprecated since DSH 0.2.2 and removable in a later major version); the reported cost matches folding the session log directly.
- A rejected model or reasoning-effort switch now shows a self-dismissing overlay inside the picker instead of an inline error that grew the menu; a failed model-catalog load still shows the inline error with its retry button.

## [0.3.1] - 2026-11-05

### 变更

- 只对 DeepSeek 独立的 Search / Fetch API（`deepseek-search-api` / `deepseek-fetch-api`）计入按次费；Messages 搜索（`deepseek-official`）的检索在模型回合内完成，费用已随该次请求的 token 计入，不再重复按次收费。

### Changed

- Per-request Search/Fetch fees now apply only to DeepSeek's standalone Search / Fetch APIs (`deepseek-search-api` / `deepseek-fetch-api`). Messages search (`deepseek-official`) runs inside a model turn, so its cost already arrives as that turn's tokens and is no longer charged per request.

## [0.3.0] - 2026-11-02

### 新增

- 计入 DeepSeek Search/Fetch 按次费：当 DSH 使用 DeepSeek 自带的 `deepseek-official`、`deepseek-search-api` 或 `deepseek-fetch-api` 时，按 ¥5 / 1,000 次成功请求（2026-11-01 00:00 北京时间起）计费；DuckDuckGo、Tavily、普通 HTTP 抓取等免费 provider 不计费。

### Added

- DeepSeek Search/Fetch per-request fees are now included when DSH runs on DeepSeek's own `deepseek-official`, `deepseek-search-api`, or `deepseek-fetch-api` providers: ¥5 per 1,000 successful requests from 2026-11-01 00:00 Beijing time. Free providers such as DuckDuckGo, Tavily, and plain HTTP fetch are not charged.

## [0.2.0] - 2026-10-28

### 新增

- 设置 → 模型与费用新增历史价格簿：可为已不在当前配置列表中的模型新增、编辑或删除三档价格。移除模型时会保留其价格，因此历史轮次仍能计算费用；没有显示名时回退显示原始模型 id。
- 价格来源标识与一键恢复：完整的自定义价格会覆盖 DeepSeek 内置价格表并标记为“自定义”；无需再次请求即可恢复官方峰谷价表。
- 费用面板新增未定价路由列表，并提供隐藏未定价提示的开关。
- 轮尾与输入框下方费用估算拆分为独立设置区，各自拥有总开关。
- 局域网与反向代理访问：除回环地址外，当请求的 Host 头与套接字实际监听地址一致时也信任该请求；伪造的 Host 仍会被拒绝。
- 键盘访问：费用面板为模态对话框，打开时获取焦点；模型选择器支持 ↑/↓/Home/End 与 roving tabindex。
- 新增回归测试：计价一致性、按到达时间判断峰谷、catalog 与 usage 缓存、并发保存、413 状态保留、历史价格簿、移除模型后的历史计费、可信地址校验。

### 变更

- 峰谷档位改为按 `request/header` 的到达时间判断，而不是完成时间。
- `totalTokens` 与三档用量不一致时，保留三档并将该次调用标记为 partial，而不是整条丢弃。
- catalog 与 usage 读取增加缓存；catalog 缓存可用 `?refresh=1` 绕过。
- 宿主要求为 DSH `^0.2.1-rc.3`。

### 修复

- 并发到达的保存会串行执行，避免互相覆盖；超大请求体在 `/save` 与 `/select` 上均保留 413 状态。
- 加载时清理残留的临时状态文件；由更高版本插件写入的状态改为只读，不再被覆盖。
- catalog 不可用时选择器不再接管，内置选择器保持可用。
- 显示设置以 Host 状态为唯一来源；旧版 localStorage 值会清理一次。
- 即使没有配置模型，设置页也保留保存按钮。

### Added

- Historical price book under Settings → Models & Cost: add, edit, or remove three-price entries for models that are no longer in the configured list. Removing a model keeps its price, so past turns keep their cost and fall back to the raw model id when no display name exists.
- Price-source labels and one-click restore: a complete custom price overrides the built-in DeepSeek table and is marked “Custom”; the official peak/off-peak table can be restored without another request.
- Unpriced-route list in the cost panel, plus a switch to hide unpriced notices.
- Separate settings sections for the turn tail and the composer cost estimate, each with its own master switch.
- LAN and reverse-proxy access: besides loopback, a request is trusted when its Host header matches the address the socket actually listens on. A forged Host is still rejected.
- Keyboard access: the cost panel is a modal dialog that takes focus on open; the picker supports ↑/↓/Home/End with a roving tabindex.
- Regression tests for pricing consistency, arrival-time peak/off-peak, catalog and usage caches, concurrent saves, 413 preservation, archive pricing, historical billing after model removal, and trusted authorities.

### Changed

- Peak/off-peak is now chosen from the `request/header` arrival time instead of the completion time.
- A `totalTokens` that disagrees with the three usage buckets keeps the buckets and marks the attempt partial instead of dropping it.
- Catalog and usage reads are cached; catalog caching can be bypassed with `?refresh=1`.
- Requires DSH `^0.2.1-rc.3`.

### Fixed

- Saves that arrive together are serialized so one cannot overwrite the other; oversized bodies keep their 413 status on both `/save` and `/select`.
- Stale temporary state files are removed on load; state written by a newer plugin version is read-only instead of being overwritten.
- The picker no longer takes over when the catalog is unavailable, so the built-in picker remains usable.
- Display settings have a single source of truth in Host state; legacy localStorage values are cleared once.
- The settings save button is present even with no models configured.

## [0.1.2] - 2026-10-22

### 新增

- 设置 → 模型与费用新增轮尾显示设置：可选择模型、模型提供商、费用、token、缓存命中率与文字标签，并可调整字号、间距与字重。
- 新增“让其他选择器接管输入框模型选择器”开关；关闭后恢复 DSH 内置选择器。
- 在 `peerDependencies` 中声明支持的 DSH 宿主范围，便于 dsh-market 展示宿主兼容性。

### 变更

- 轮尾数值改用与周围聊天元数据一致的次级文字颜色，不再是亮白色。
- 轮尾字段改用间距分隔，不再使用中点；移除悬停说明。
- 费用详情面板的模型列加宽，可完整显示 `DeepSeek-V4.1-Flash`。

### Added

- Turn-tail display settings under Settings → Models & Cost: choose models, model provider, cost, tokens, cache-hit rate, and text labels; adjust font size, spacing, and weight.
- A switch to let another picker take over the composer model selector; turning it off restores the built-in DSH picker.
- Declared the supported DSH host range in `peerDependencies` so dsh-market can show host compatibility.

### Changed

- Turn-tail values now use the same secondary text color as the surrounding chat metadata instead of bright white.
- Turn-tail fields are separated by spacing rather than middle dots, and the hover explanation has been removed.
- The model column in the cost details panel is wide enough to show `DeepSeek-V4.1-Flash` without truncation.

## [0.1.1] - 2026-10-21

### 新增

- 在每轮末尾、本轮费用旁显示该轮使用的模型。

### Added

- Show the model or models used by each turn at the end of that turn, next to the per-turn cost.

## [0.1.0] - 2026-10-20

### 新增

- 输入框模型选择器支持自定义已配置模型的顺序。
- 每个模型可编辑三档每百万 token 价格：缓存命中输入、缓存未命中输入、输出。
- 为 `deepseek-flash` 与 `deepseek-v4-pro` 内置 DeepSeek 官方峰谷价，按每次用量事件的北京时间选择档位。
- 提供逐轮与会话费用估算：输入框下方摘要、轮尾金额，以及按轮次和模型分组的详情面板。
- 状态本地持久化到 `~/.dsh/model-billing.json`，使用原子写入。

### Added

- Custom ordering for configured models in the composer model picker.
- Three editable per-million-token prices per model: cache-hit input, cache-miss input, and output.
- Built-in official DeepSeek peak/off-peak prices for `deepseek-flash` and `deepseek-v4-pro`, selected from each usage event's Beijing time.
- Per-turn and session cost estimates with a composer summary, turn-tail amount, and a detail panel grouped by turn and model.
- Local persistence at `~/.dsh/model-billing.json` with atomic writes.
