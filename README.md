<div align="center">
  <img src="docs/icons/crypto-ticker.svg" width="96" height="96" alt="Crypto Ticker" />
  <h1>dsh-plugin-crypto-ticker</h1>
  <p>Real-time crypto prices in the DeepSeek Harness right sidebar — with carousel float windows.<br/>DeepSeek Harness 右侧栏实时币价插件，支持多选轮播浮窗。</p>
</div>

---

## English

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin that adds a **Markets** tab to the right sidebar, streaming live USDT prices and 24h change for major coins.

### Features

- **Live feed** — connects to the Binance combined ticker WebSocket first; price ticks flash green/red.
- **Resilient fallback** — if the socket delivers nothing within 8s or drops, it falls back to a REST polling chain: Binance (5s) → OKX (5s) → CoinGecko (15s). A supplement loop backfills any pair the stream never delivers, so no row stays stuck.
- **Carousel floats** — multi-select coins and float them in a **single window** that rotates through them (default every 5s). Dots show the current position; click a dot to jump.
- **Switch interval** — set the rotation interval (1–120s) in the sidebar *Manage coins* panel; it applies to all carousel floats instantly and persists.
- **Per-window opacity** — each float has a 20–100% opacity slider, remembered per window.
- **Manage coins** — add/remove coins from the gear panel; Binance/OKX pairs are derived automatically (`SYM+USDT` / `SYM-USDT`). The feed rebuilds live.
- **Master power switch** — stop all real-time fetching (socket, polling, supplement) with one click; prices freeze, state persists across restarts.
- Floats are draggable, position-persisted, and keep streaming even when the sidebar is collapsed. UI follows the DSH language (English / 中文).

### Install

**From a plugin market / index** (recommended): enable **Plugins → Experimental plugins → Custom plugin indexes**, open **Discover**, *Add index source*, and paste the index URL:

```
https://TomContral.github.io/dsh-plugin-crypto-ticker/index.json
```

**Manual (Git)**: install the bundle from this repository in the DSH Plugins page, or add it to your web profile:

```
github:TomContral/dsh-plugin-crypto-ticker#<commit-or-tag>
```

### Data sources

Binance WebSocket → Binance REST → OKX REST → CoinGecko REST. If all sources fail it shows *Offline* with a retry button and retries every 30s.

### Known limitations

- Colors follow the international crypto convention (green up / red down).
- Direct Binance access may be blocked on some networks (e.g. mainland China); the plugin automatically falls back to OKX / CoinGecko. A system proxy may be needed if all sources are unreachable.

---

## 中文

一个 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件，在右侧栏新增「行情」tab，实时推送主流币的 USDT 价格与 24h 涨跌。

### 功能

- **实时行情**：优先连币安组合 ticker WebSocket，价格变动红绿闪烁。
- **稳健降级**：8 秒无数据或断线时自动降级 REST 轮询链 Binance（5s）→ OKX（5s）→ CoinGecko（15s）；补齐机制保证没有哪一行一直卡在「…」。
- **轮播浮窗**：多选代币后放进**同一个浮窗**轮播（默认 5 秒切换），小圆点指示当前位置，点圆点可手动跳转。
- **切换间隔**：在侧边「管理代币」面板设置轮播间隔（1–120 秒），立即作用于所有轮播浮窗并持久化。
- **浮窗透明度**：每张浮窗 20–100% 滑条，按窗记忆。
- **增删代币**：齿轮面板增删代币，币安对 / OKX 对自动推导，行情连接即时重建。
- **总开关**：一键停止全部实时获取，价格冻结，状态持久化，重启不偷偷连网。
- 浮窗可拖拽、位置记忆，侧栏收起照样实时跳；界面跟随 DSH 语言（中 / 英）。

### 安装

**通过插件市场 / 索引**（推荐）：在 **插件 → 实验性插件 → Custom plugin indexes** 打开开关，进 **Discover**，*Add index source* 填入索引地址：

```
https://TomContral.github.io/dsh-plugin-crypto-ticker/index.json
```

**手动（Git）**：在 DSH 插件页从本仓库安装，或加进 web profile：

```
github:TomContral/dsh-plugin-crypto-ticker#<commit-或-tag>
```

### 已知限制

- 涨跌配色为国际惯例（绿涨红跌）。
- 国内网络直连币安可能不通，插件自动走 OKX / CoinGecko；若全部不通需要系统代理。

---

## Development / 开发

| File | Role |
|---|---|
| `package.json` | `dsh.bundle.patch` + `dsh.client` (platform: web) declaration |
| `cordis.patch.yml` | Inserts one host Loader row `crypto-ticker` |
| `lib/index.js` | Host half: empty `apply` (placeholder Loader row) |
| `lib/client.js` | Browser half: hand-written factory-style CJS bundle; registers the tab type + slot body + float layer |
| `docs/index.json` | Plugin-market index template (serve via GitHub Pages) |
| `docs/icons/crypto-ticker.svg` | Market / repo icon |

`lib/client.js` follows the `@deepseek-ai/dsh-client-modules` bundle protocol (`window.__ModuleLoader__.load({ id, factory })`) — no build step. It only requires `react`, `react/jsx-runtime`, `react-dom/client` from the platform base. Singletons: `coinStore` (watchlist), `feedManager` (refcounted feed), `floatStore` (float windows), `intervalStore` (global rotation interval), and `FloatLayer` (an independent React root on `document.body`).

The market index lives in `docs/` so GitHub Pages (main branch `/docs`) serves it at `https://TomContral.github.io/dsh-plugin-crypto-ticker/index.json`. Before publishing, replace `TomContral` / `TomContral`, and set each version's `commit` to the real 40-char SHA and `publishTimestamp` to the publish time (Unix seconds).

## License

[MIT](LICENSE)
