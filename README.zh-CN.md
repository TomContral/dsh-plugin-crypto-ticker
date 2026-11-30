<div align="center">
  <img src="docs/icons/crypto-ticker.svg" width="96" height="96" alt="Crypto Ticker" />
  <h1>dsh-plugin-crypto-ticker</h1>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT" /></a>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DSH-%3E%3D0.2.0--rc.2-6366f1" alt="DSH >= 0.2.0-rc.2" /></a>
    <a href="https://github.com/TomContral/dsh-plugin-crypto-ticker/stargazers"><img src="https://img.shields.io/github/stars/TomContral/dsh-plugin-crypto-ticker?style=flat&color=8b5cf6" alt="GitHub stars" /></a>
  </p>
  <p>DeepSeek Harness 右侧栏实时币价插件，支持多选轮播浮窗。</p>
  <p>
    <a href="README.md">English</a> ·
    <a href="README.zh-CN.md"><strong>简体中文</strong></a>
  </p>
</div>

---

一个 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件，在右侧栏新增「行情」tab，实时推送主流币的 USDT 价格与 24h 涨跌。

## 功能

- **实时行情**：优先连币安组合 ticker WebSocket，价格变动红绿闪烁。
- **稳健降级**：8 秒无数据或断线时自动降级 REST 轮询链 Binance（5s）→ OKX（5s）→ CoinGecko（15s）；补齐机制保证没有哪一行一直卡在「…」。
- **轮播浮窗**：多选代币后放进**同一个浮窗**轮播（默认 5 秒切换），小圆点指示当前位置，点圆点可手动跳转。
- **切换间隔**：在侧边「管理代币」面板设置轮播间隔（1–120 秒），立即作用于所有轮播浮窗并持久化。
- **浮窗透明度**：每张浮窗 20–100% 滑条，按窗记忆。
- **增删代币**：齿轮面板增删代币，币安对 / OKX 对自动推导，行情连接即时重建。
- **总开关**：一键停止全部实时获取，价格冻结，状态持久化，重启不偷偷连网。
- 浮窗可拖拽、位置记忆，侧栏收起照样实时跳；界面跟随 DSH 语言（中 / 英）。

## 安装

**通过插件市场 / 索引**（推荐）：在 **插件 → 实验性插件 → Custom plugin indexes** 打开开关，进 **Discover**，*Add index source* 填入索引地址：

```
https://tomcontral.github.io/dsh-plugin-crypto-ticker/index.json
```

**手动（Git）**：在 DSH 插件页从本仓库安装，或加进 web profile：

```
github:TomContral/dsh-plugin-crypto-ticker#v0.1.0
```

## 数据来源

币安 WebSocket → 币安 REST → OKX REST → CoinGecko REST。全部源失败时显示「离线」+ 重试按钮，每 30 秒自动重试。

## 已知限制

- 涨跌配色为国际惯例（绿涨红跌）。
- 国内网络直连币安可能不通，插件自动走 OKX / CoinGecko；若全部不通需要系统代理。

## 开发

| 文件 | 职责 |
|---|---|
| `package.json` | `dsh.bundle.patch` + `dsh.client`（platform: web）声明 |
| `cordis.patch.yml` | 插入一条 host Loader 行 `crypto-ticker` |
| `lib/index.js` | host 半侧：空 `apply`（占位 Loader 行） |
| `lib/client.js` | 浏览器半侧：手写 factory 形 CJS bundle，注册 tab 类型 + slot 正文 + 浮窗层 |
| `docs/index.json` | 插件市场索引（经 GitHub Pages 托管） |
| `docs/icons/crypto-ticker.svg` | 市场 / 仓库图标 |

`lib/client.js` 按 `@deepseek-ai/dsh-client-modules` 的 bundle 协议手写（`window.__ModuleLoader__.load({ id, factory })`），无需构建步骤；只 require 平台基座里的 `react`、`react/jsx-runtime`、`react-dom/client`。内部单例：`coinStore`（代币清单）、`feedManager`（引用计数行情连接）、`floatStore`（浮窗）、`intervalStore`（全局轮播间隔）、`FloatLayer`（挂到 `document.body` 的独立 React root）。

市场索引放在 `docs/`，GitHub Pages（main 分支 `/docs`）即在 `https://tomcontral.github.io/dsh-plugin-crypto-ticker/index.json` 提供它。

## 许可证

[MIT](LICENSE)
