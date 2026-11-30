# dshmarket 投稿物料

提交到 https://dshmarket.com/ 时按字段复制即可。

## 基本信息

| 字段 | 内容 |
|---|---|
| 插件名称 | `dsh-plugin-crypto-ticker` |
| 显示标题 | 实时行情 / Crypto Ticker |
| 仓库地址 | https://github.com/TomContral/dsh-plugin-crypto-ticker |
| 索引地址（如有该字段） | https://tomcontral.github.io/dsh-plugin-crypto-ticker/index.json |
| 作者 | TomContral |
| 版本 | 0.1.0 |
| 许可证 | MIT |
| 分类 | 金融行情 / 工具 |
| 标签 | crypto, ticker, binance, websocket, sidebar, float-window |

## 一句话简介

**中文：** DSH 右侧栏实时币价插件，币安 WebSocket + 多重降级，多选轮播浮窗。

**English:** Live crypto prices in the DSH right sidebar — Binance WebSocket with fallbacks and carousel float windows.

## 详细介绍（中文）

在 DeepSeek Harness 右侧栏加一个「行情」tab，实时推送 BTC / ETH / SOL / BNB / XRP / DOGE / HYPE 等主流币的 USDT 价格与 24h 涨跌。

- 实时：优先连币安组合 ticker WebSocket，价格变动红绿闪烁。
- 稳健：8 秒无数据或断线自动降级 REST 轮询链 Binance → OKX → CoinGecko，补齐机制保证没有哪行卡在「…」。
- 轮播浮窗：多选代币放进同一个浮窗轮播（默认 5 秒切换），圆点指示位置、可手动跳转；切换间隔在侧边面板调（1–120 秒）。
- 浮窗透明度按窗可调（20–100%），可拖拽、位置记忆，侧栏收起照样实时跳。
- 增删代币：齿轮面板自助增删，币安对 / OKX 对自动推导，行情连接即时重建。
- 总开关：一键停止全部实时获取，价格冻结、状态持久化，重启不偷偷连网。
- 界面跟随 DSH 语言（中 / 英）。

无需构建步骤，手写 bundle 直接跑；国内网络直连币安不通时自动走 OKX / CoinGecko。

## Description (English)

Adds a Markets tab to the DeepSeek Harness right sidebar, streaming live USDT prices and 24h change for major coins.

- Live: Binance combined ticker WebSocket first, price ticks flash green/red.
- Resilient: falls back to a REST chain (Binance → OKX → CoinGecko) on timeout/drop; a supplement loop keeps every row filled.
- Carousel floats: multi-select coins into one rotating window (default 5s), dot navigation, sidebar-configurable interval (1–120s).
- Per-window opacity (20–100%), draggable, position-persisted; keeps streaming with the sidebar collapsed.
- Manage coins: add/remove from the gear panel, pairs auto-derived, feed rebuilds live.
- Master power switch: stop all fetching, freeze prices, persisted across restarts.
- UI follows the DSH language (English / 中文).

No build step; hand-written bundle. Auto-falls back to OKX / CoinGecko when Binance is unreachable.
