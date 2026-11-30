window.__ModuleLoader__.load({
	id: "dsh-plugin-crypto-ticker",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		let react_dom_client = require("react-dom/client");

		//#region styles
		const css = ".ctk_root{display:flex;flex-direction:column;height:100%;min-height:0;color:var(--dsw-alias-label-primary);font-size:13px}.ctk_header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px 8px}.ctk_title{font-size:14px;font-weight:600;white-space:nowrap}.ctk_headright{display:flex;align-items:center;gap:4px;min-width:0}.ctk_status{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.ctk_dot{width:7px;height:7px;border-radius:50%;background:#9ca3af;flex:none}.ctk_status[data-mode=ws] .ctk_dot{background:#16a34a;box-shadow:0 0 6px rgba(22,163,74,.55)}.ctk_status[data-mode=poll] .ctk_dot{background:#f59e0b}.ctk_status[data-mode=offline] .ctk_dot{background:#dc2626}.ctk_list{flex:1;min-height:0;overflow-y:auto;padding:0 8px}.ctk_row{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:10px}.ctk_row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}.ctk_row[data-select=true]{cursor:pointer}.ctk_badge{width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;color:#fff;flex:none;letter-spacing:.02em;background:#6b7280}.ctk_badge[data-symbol=BTC]{background:#f7931a}.ctk_badge[data-symbol=ETH]{background:#627eea}.ctk_badge[data-symbol=SOL]{background:#9945ff}.ctk_badge[data-symbol=BNB]{background:#f0b90b;color:#3a2e00}.ctk_badge[data-symbol=XRP]{background:#23292f}.ctk_badge[data-symbol=DOGE]{background:#c2a633}.ctk_badge[data-symbol=HYPE]{background:#97fce4;color:#0b3b2e}.ctk_check{width:24px;height:24px;flex:none;border-radius:7px;border:1.5px solid var(--dsw-alias-border-l3);display:flex;align-items:center;justify-content:center;font-size:13px;color:#fff}.ctk_check[data-on=true]{background:var(--dsw-alias-state-business-primary,#4f8ef7);border-color:var(--dsw-alias-state-business-primary,#4f8ef7)}.ctk_names{display:flex;flex-direction:column;min-width:0;flex:1;gap:1px}.ctk_symbol{font-weight:600;font-size:13px}.ctk_name{font-size:11px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ctk_values{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex:none}.ctk_price{font-variant-numeric:tabular-nums;font-weight:600;font-size:13px}.ctk_placeholder{color:var(--dsw-alias-label-tertiary);font-weight:400}.ctk_price[data-dir=up]{animation:ctk-up .7s ease-out}.ctk_price[data-dir=down]{animation:ctk-down .7s ease-out}@keyframes ctk-up{0%{color:#16a34a}100%{color:var(--dsw-alias-label-primary)}}@keyframes ctk-down{0%{color:#dc2626}100%{color:var(--dsw-alias-label-primary)}}.ctk_change{font-size:11px;font-variant-numeric:tabular-nums;padding:1px 6px;border-radius:6px}.ctk_change[data-up=true]{color:#16a34a;background:rgba(22,163,74,.12)}.ctk_change[data-up=false]{color:#dc2626;background:rgba(220,38,38,.12)}.ctk_iconbtn{width:24px;height:24px;flex:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:7px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}.ctk_iconbtn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.ctk_iconbtn[data-on=true]{color:var(--dsw-alias-state-business-primary,#4f8ef7)}.ctk_power{width:24px;height:24px;flex:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:7px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}.ctk_power:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.ctk_power[data-on=true]{color:#16a34a}.ctk_retry{margin:6px 14px;padding:6px 12px;font:inherit;font-size:12px;color:var(--dsw-alias-label-primary);background:transparent;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;cursor:pointer}.ctk_retry:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}.ctk_retry:disabled{opacity:.4;cursor:default}.ctk_selbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 14px;font-size:12px;color:var(--dsw-alias-label-secondary);border-bottom:.5px solid var(--dsw-alias-border-l2)}.ctk_selbar_btns{display:flex;gap:6px}.ctk_selbar .ctk_retry{margin:0;padding:4px 10px}.ctk_footer{display:flex;justify-content:space-between;gap:8px;padding:8px 14px 10px;font-size:11px;color:var(--dsw-alias-label-tertiary);border-top:.5px solid var(--dsw-alias-border-l2);font-variant-numeric:tabular-nums}.ctk_manage{flex:1;min-height:0;display:flex;flex-direction:column;overflow-y:auto;padding:0 14px 10px}.ctk_manage_head{display:flex;align-items:center;justify-content:space-between;padding:8px 0}.ctk_manage_title{font-size:13px;font-weight:600}.ctk_manage_head .ctk_retry{margin:0;padding:4px 10px}.ctk_manage_list{display:flex;flex-direction:column;gap:2px;margin-bottom:10px}.ctk_manage_row{display:flex;align-items:center;gap:10px;padding:6px 4px;border-radius:8px}.ctk_manage_row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}.ctk_manage_row .ctk_badge{width:24px;height:24px;font-size:7px}.ctk_manage_form{display:flex;flex-direction:column;gap:8px;border-top:.5px solid var(--dsw-alias-border-l2);padding-top:10px}.ctk_input{font:inherit;font-size:12px;padding:7px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-interactive-bg-hover,transparent);color:var(--dsw-alias-label-primary);outline:none}.ctk_input:focus{border-color:var(--dsw-alias-state-business-primary,#4f8ef7)}.ctk_input::placeholder{color:var(--dsw-alias-label-tertiary)}.ctk_manage_err{font-size:11px;color:#dc2626}.ctk_manage_form .ctk_retry{margin:0;align-self:flex-start}.ctk_manage_interval{display:flex;align-items:center;gap:8px;border-top:.5px solid var(--dsw-alias-border-l2);padding-top:10px;margin-top:10px;font-size:12px;color:var(--dsw-alias-label-secondary)}.ctk_floatlayer{position:fixed;inset:0;pointer-events:none;z-index:900}.ctk_float{position:absolute;width:200px;pointer-events:auto;background:var(--dsw-hovercard-bg,var(--dsw-alias-bg-layer-2,#2c2c2e));border:1px solid var(--dsw-alias-border-l2);border-radius:12px;box-shadow:var(--dsw-shadow-lv3,0 10px 30px rgba(0,0,0,.3));color:var(--dsw-alias-label-primary);user-select:none;overflow:hidden}.ctk_float_head{display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:grab;touch-action:none}.ctk_float_head:active{cursor:grabbing}.ctk_float .ctk_badge{width:22px;height:22px;font-size:7px}.ctk_float_names{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.ctk_float_sym{font-size:12px;font-weight:600}.ctk_float_name{font-size:10px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ctk_float_close{width:20px;height:20px;flex:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;border-radius:6px;font-size:14px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0}.ctk_float_close:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.ctk_float_body{padding:2px 12px 6px}.ctk_float_price{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.01em}.ctk_float_price[data-dir=up]{animation:ctk-up .7s ease-out}.ctk_float_price[data-dir=down]{animation:ctk-down .7s ease-out}.ctk_float_meta{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:11px}.ctk_float_src{display:inline-flex;align-items:center;gap:5px;color:var(--dsw-alias-label-tertiary);font-size:10px;margin-left:auto}.ctk_float_retry{border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:10px;border-radius:6px;padding:2px 8px;cursor:pointer}.ctk_float_retry:hover{background:var(--dsw-alias-interactive-bg-hover)}.ctk_float_power{width:18px;height:18px;flex:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:5px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}.ctk_float_power:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.ctk_float_power[data-on=true]{color:#16a34a}.ctk_float_dots{display:flex;align-items:center;gap:5px;padding:2px 12px 4px}.ctk_float_dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-border-l3);cursor:pointer;padding:0;border:0;flex:none}.ctk_float_dot[data-on=true]{background:var(--dsw-alias-state-business-primary,#4f8ef7);transform:scale(1.35)}.ctk_float_count{font-size:10px;color:var(--dsw-alias-label-tertiary);margin-left:auto;font-variant-numeric:tabular-nums}.ctk_float_interval{display:flex;align-items:center;gap:6px;padding:0 12px 6px;font-size:10px;color:var(--dsw-alias-label-tertiary)}.ctk_float_intinput{width:46px;font:inherit;font-size:11px;padding:2px 4px;border-radius:6px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-interactive-bg-hover,transparent);color:var(--dsw-alias-label-primary);outline:none;text-align:center}.ctk_float_intinput:focus{border-color:var(--dsw-alias-state-business-primary,#4f8ef7)}.ctk_float_opacity{display:flex;align-items:center;gap:8px;padding:2px 12px 8px}.ctk_float_oplabel{font-size:10px;color:var(--dsw-alias-label-tertiary);flex:none}.ctk_float_oprange{flex:1;min-width:0;accent-color:var(--dsw-alias-state-business-primary,#4f8ef7);height:14px;cursor:pointer;margin:0}";
		const tagId = "dsh-plugin-crypto-ticker/ticker.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-plugin-crypto-ticker";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion

		//#region constants
		const NS = "cryptoTicker";
		const TYPE_ID = "dsh-plugin-crypto-ticker";
		const KIND = "crypto-ticker";
		const DEFAULT_COINS = [
			{ symbol: "BTC", name: "Bitcoin", binance: "BTCUSDT", okx: "BTC-USDT", gecko: "bitcoin" },
			{ symbol: "ETH", name: "Ethereum", binance: "ETHUSDT", okx: "ETH-USDT", gecko: "ethereum" },
			{ symbol: "SOL", name: "Solana", binance: "SOLUSDT", okx: "SOL-USDT", gecko: "solana" },
			{ symbol: "BNB", name: "BNB", binance: "BNBUSDT", okx: "BNB-USDT", gecko: "binancecoin" },
			{ symbol: "XRP", name: "XRP", binance: "XRPUSDT", okx: "XRP-USDT", gecko: "ripple" },
			{ symbol: "DOGE", name: "Dogecoin", binance: "DOGEUSDT", okx: "DOGE-USDT", gecko: "dogecoin" },
			{ symbol: "HYPE", name: "Hyperliquid", binance: "HYPEUSDT", okx: "HYPE-USDT", gecko: "hyperliquid" }
		];
		const FLOAT_KEY = "dsh-crypto-ticker-floats-v2";
		const PAUSE_KEY = "dsh-crypto-ticker-paused-v1";
		const COINS_KEY = "dsh-crypto-ticker-coins-v1";
		const FLOAT_W = 200;
		const FLOAT_H = 210;
		const DEFAULT_INTERVAL = 5;
		const INTERVAL_KEY = "dsh-crypto-ticker-interval-v1";
		//#endregion

		//#region locales
		const zh = {
			title: "行情",
			guideTitle: "行情",
			guideDesc: "数字货币实时价格",
			live: "实时",
			polling: "轮询",
			connecting: "连接中…",
			offline: "离线",
			updated: "更新于",
			waiting: "等待数据…",
			retry: "重试",
			unit: "USDT 计价",
			floatTip: "浮窗显示该币种",
			floatClose: "关闭浮窗",
			off: "已关闭",
			powerOn: "开启实时行情",
			powerOff: "关闭实时行情",
			manage: "管理代币",
			manageTip: "新增 / 删除代币",
			selectTip: "多选代币，轮播浮窗展示",
			symbolPlaceholder: "代码，如 ADA",
			namePlaceholder: "名称（可选）",
			geckoPlaceholder: "CoinGecko ID（可选）",
			add: "添加",
			done: "完成",
			cancel: "取消",
			removeTip: "删除该代币",
			floatSelected: "浮窗展示",
			selected: "已选",
			opacity: "透明度",
			switchInterval: "切换间隔",
			manageInterval: "轮播切换间隔",
			seconds: "秒",
			duplicate: "该代币已存在",
			emptySymbol: "请输入代币代码"
		};
		const en = {
			title: "Markets",
			guideTitle: "Markets",
			guideDesc: "Live crypto prices",
			live: "live",
			polling: "polling",
			connecting: "Connecting…",
			offline: "Offline",
			updated: "Updated",
			waiting: "Waiting for data…",
			retry: "Retry",
			unit: "in USDT",
			floatTip: "Float this coin",
			floatClose: "Close float",
			off: "Off",
			powerOn: "Resume live updates",
			powerOff: "Stop live updates",
			manage: "Manage coins",
			manageTip: "Add or remove coins",
			selectTip: "Multi-select coins for a carousel float",
			symbolPlaceholder: "Symbol, e.g. ADA",
			namePlaceholder: "Name (optional)",
			geckoPlaceholder: "CoinGecko ID (optional)",
			add: "Add",
			done: "Done",
			cancel: "Cancel",
			removeTip: "Remove coin",
			floatSelected: "Float selected",
			selected: "Selected",
			opacity: "Opacity",
			switchInterval: "Interval",
			manageInterval: "Carousel interval",
			seconds: "s",
			duplicate: "Coin already exists",
			emptySymbol: "Enter a symbol"
		};
		//#endregion

		//#region format helpers
		function formatPrice(v) {
			if (!Number.isFinite(v)) return "—";
			if (v >= 1000) return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
			if (v >= 1) return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 });
			if (v >= 0.01) return v.toFixed(4);
			return v.toPrecision(4);
		}
		function formatChange(v) {
			if (!Number.isFinite(v)) return "—";
			return (v >= 0 ? "+" : "") + v.toFixed(2) + "%";
		}
		async function fetchJson(url, timeoutMs) {
			const controller = new AbortController();
			const timer = setTimeout(() => controller.abort(), timeoutMs);
			try {
				const res = await fetch(url, { signal: controller.signal, headers: { accept: "application/json" } });
				if (!res.ok) throw new Error("HTTP " + res.status);
				return await res.json();
			} finally {
				clearTimeout(timer);
			}
		}
		function clampX(x) {
			const width = typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1200;
			return Math.max(8, Math.min(x, width - FLOAT_W - 8));
		}
		function clampY(y) {
			const height = typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 800;
			return Math.max(8, Math.min(y, height - FLOAT_H - 8));
		}
		//#endregion

		//#region coin store
		/**
		 * The watchlist itself: defaults plus user additions/removals, persisted.
		 * Everything that derives from the coin set (WebSocket URL, REST queries,
		 * the list, the floats) reads this store live, so editing the watchlist
		 * reshapes the feed without a reload.
		 */
		const coinStore = (() => {
			let coins = DEFAULT_COINS.map((c) => ({ ...c }));
			const listeners = new Set();
			const notify = () => {
				for (const listener of listeners) listener();
			};
			const persist = () => {
				try { localStorage.setItem(COINS_KEY, JSON.stringify(coins)); } catch {}
			};
			const normalize = (c) => {
				const symbol = String(c.symbol).toUpperCase();
				return { symbol, name: c.name || symbol, binance: c.binance || symbol + "USDT", okx: c.okx || symbol + "-USDT", gecko: c.gecko || "" };
			};
			return {
				getSnapshot: () => coins,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => listeners.delete(listener);
				},
				load() {
					try {
						const arr = JSON.parse(localStorage.getItem(COINS_KEY) ?? "null");
						if (Array.isArray(arr) && arr.length > 0) coins = arr.filter((c) => c && c.symbol).map(normalize);
					} catch {}
				},
				add(input) {
					const symbol = String(input.symbol ?? "").trim().toUpperCase();
					if (!symbol || coins.some((c) => c.symbol === symbol)) return false;
					coins = [...coins, normalize({ symbol, name: String(input.name ?? "").trim(), gecko: String(input.gecko ?? "").trim() })];
					persist();
					notify();
					return true;
				},
				remove(symbol) {
					coins = coins.filter((c) => c.symbol !== symbol);
					persist();
					notify();
				}
			};
		})();
		function currentCoins() {
			return coinStore.getSnapshot();
		}
		function binanceMap() {
			return new Map(currentCoins().map((c) => [c.binance, c.symbol]));
		}
		function binanceWsUrl() {
			return "wss://stream.binance.com:9443/stream?streams=" + currentCoins().map((c) => c.binance.toLowerCase() + "@ticker").join("/");
		}
		//#endregion

		//#region REST sources (fallback chain)
		const REST_SOURCES = [
			{
				name: "Binance",
				intervalMs: 5000,
				async fetch() {
					const coins = currentCoins();
					if (coins.length === 0) throw new Error("no coins");
					const symbols = encodeURIComponent(JSON.stringify(coins.map((c) => c.binance)));
					const arr = await fetchJson("https://api.binance.com/api/v3/ticker/24hr?symbols=" + symbols, 8000);
					if (!Array.isArray(arr)) throw new Error("bad payload");
					const map = binanceMap();
					return arr.filter((d) => map.has(d.symbol)).map((d) => ({
						symbol: map.get(d.symbol),
						price: parseFloat(d.lastPrice),
						change: parseFloat(d.priceChangePercent)
					}));
				}
			},
			{
				name: "OKX",
				intervalMs: 5000,
				async fetch() {
					const coins = currentCoins();
					if (coins.length === 0) throw new Error("no coins");
					const json = await fetchJson("https://www.okx.com/api/v5/market/tickers?instType=SPOT", 8000);
					const wanted = new Map(coins.map((c) => [c.okx, c.symbol]));
					const rows = (json.data ?? []).filter((d) => wanted.has(d.instId));
					if (rows.length === 0) throw new Error("no rows");
					return rows.map((d) => {
						const last = parseFloat(d.last);
						const open = parseFloat(d.open24h);
						return { symbol: wanted.get(d.instId), price: last, change: open > 0 ? (last - open) / open * 100 : 0 };
					});
				}
			},
			{
				name: "CoinGecko",
				intervalMs: 15000,
				async fetch() {
					const coins = currentCoins().filter((c) => c.gecko);
					if (coins.length === 0) throw new Error("no gecko ids");
					const ids = coins.map((c) => c.gecko).join(",");
					const json = await fetchJson("https://api.coingecko.com/api/v3/simple/price?ids=" + ids + "&vs_currencies=usd&include_24hr_change=true", 10000);
					const rows = coins.filter((c) => json[c.gecko]?.usd !== undefined).map((c) => ({
						symbol: c.symbol,
						price: json[c.gecko].usd,
						change: json[c.gecko].usd_24h_change ?? 0
					}));
					if (rows.length === 0) throw new Error("no rows");
					return rows;
				}
			}
		];
		//#endregion

		//#region feed engine
		/**
		 * One market connection: try the Binance combined ticker WebSocket first;
		 * if it cannot deliver within the grace window, or dies later, fall back
		 * to a REST polling chain (Binance -> OKX -> CoinGecko). While the socket
		 * is live, a slow supplement loop backfills any pair the stream never
		 * delivers, so no row can stay stuck at "…". Every transition is reported
		 * through `emit`; `stop()` releases everything.
		 */
		class TickerFeed {
			constructor(emit) {
				this.emit = emit;
				this.dead = false;
				this.ws = null;
				this.wsTimer = null;
				this.timer = null;
				this.suppTimer = null;
				this.announced = false;
				this.seen = new Set();
			}
			start() {
				this.emit({ mode: "connecting", source: null, error: null });
				this.tryWebSocket();
			}
			retry() {
				this.stopSockets();
				this.announced = false;
				this.seen = new Set();
				this.start();
			}
			stopSockets() {
				if (this.wsTimer !== null) { clearTimeout(this.wsTimer); this.wsTimer = null; }
				if (this.timer !== null) { clearTimeout(this.timer); this.timer = null; }
				if (this.suppTimer !== null) { clearTimeout(this.suppTimer); this.suppTimer = null; }
				if (this.ws !== null) {
					const ws = this.ws;
					this.ws = null;
					try { ws.close(); } catch {}
				}
			}
			tryWebSocket() {
				if (this.dead) return;
				if (currentCoins().length === 0) { this.startPolling(); return; }
				let ws;
				try { ws = new WebSocket(binanceWsUrl()); } catch { this.startPolling(); return; }
				this.ws = ws;
				let gotMessage = false;
				this.wsTimer = setTimeout(() => {
					this.wsTimer = null;
					if (!gotMessage && this.ws === ws) {
						this.ws = null;
						try { ws.close(); } catch {}
						this.startPolling();
					}
				}, 8000);
				ws.onmessage = (event) => {
					if (this.dead || this.ws !== ws) return;
					gotMessage = true;
					if (this.wsTimer !== null) { clearTimeout(this.wsTimer); this.wsTimer = null; }
					if (!this.announced) {
						this.announced = true;
						this.emit({ mode: "ws", source: "Binance", error: null });
						this.startSupplement();
					}
					try {
						const msg = JSON.parse(event.data);
						const d = msg.data ?? msg;
						const symbol = binanceMap().get(d?.s);
						if (symbol === undefined) return;
						this.seen.add(symbol);
						this.emit({ quote: { symbol, price: parseFloat(d.c), change: parseFloat(d.P) } });
					} catch {}
				};
				ws.onerror = () => {};
				ws.onclose = () => {
					if (this.dead || this.ws !== ws) return;
					this.ws = null;
					if (this.wsTimer !== null) { clearTimeout(this.wsTimer); this.wsTimer = null; }
					this.startPolling();
				};
			}
			startSupplement() {
				const tick = async () => {
					this.suppTimer = null;
					if (this.dead || this.ws === null) return;
					if (currentCoins().some((c) => !this.seen.has(c.symbol))) {
						for (const source of REST_SOURCES) {
							if (this.dead || this.ws === null) return;
							try {
								const quotes = await source.fetch();
								if (this.dead || this.ws === null) return;
								for (const q of quotes) {
									if (!this.seen.has(q.symbol)) {
										this.seen.add(q.symbol);
										this.emit({ quote: q });
									}
								}
								break;
							} catch {}
						}
					}
					if (!this.dead && this.ws !== null) this.suppTimer = setTimeout(tick, 15000);
				};
				this.suppTimer = setTimeout(tick, 6000);
			}
			startPolling() {
				if (this.dead) return;
				const attempt = async () => {
					if (this.dead) return;
					for (const source of REST_SOURCES) {
						if (this.dead) return;
						try {
							const quotes = await source.fetch();
							if (this.dead) return;
							this.emit({ mode: "poll", source: source.name, error: null });
							for (const quote of quotes) this.emit({ quote });
							this.timer = setTimeout(attempt, source.intervalMs);
							return;
						} catch {}
					}
					if (this.dead) return;
					this.emit({ mode: "offline", source: null, error: "all-sources-failed" });
					this.timer = setTimeout(attempt, 30000);
				};
				attempt();
			}
			stop() {
				this.dead = true;
				this.stopSockets();
			}
		}
		function mergeState(prev, patch) {
			const next = { ...prev };
			if (patch.paused !== undefined) next.paused = patch.paused;
			if (patch.mode !== undefined) {
				next.mode = patch.mode;
				next.source = patch.source;
				next.error = patch.error ?? null;
			}
			if (patch.quote !== undefined) {
				const q = patch.quote;
				if (Number.isFinite(q.price)) {
					const old = prev.quotes[q.symbol];
					const dir = old === undefined ? null : q.price > old.price ? "up" : q.price < old.price ? "down" : old.dir;
					next.quotes = { ...prev.quotes, [q.symbol]: { ...q, dir, flash: (old?.flash ?? 0) + 1 } };
					next.updatedAt = Date.now();
				}
			}
			return next;
		}
		//#endregion

		//#region shared singletons
		/**
		 * Refcounted market feed shared by the sidebar tab and every float
		 * window, with a persisted master power switch. While paused nothing
		 * connects and prices freeze. Editing the watchlist rebuilds a live feed
		 * so new pairs join the stream and removed ones drop out.
		 */
		const feedManager = (() => {
			let paused = false;
			try { paused = localStorage.getItem(PAUSE_KEY) === "1"; } catch {}
			let state = { mode: paused ? "off" : "connecting", source: null, quotes: {}, updatedAt: 0, error: null, paused };
			const listeners = new Set();
			let feed = null;
			let consumers = 0;
			const emit = (patch) => {
				state = mergeState(state, patch);
				for (const listener of listeners) listener();
			};
			const startFeed = () => {
				if (feed === null && !paused && consumers > 0 && currentCoins().length > 0) {
					feed = new TickerFeed(emit);
					feed.start();
				}
			};
			const stopFeed = () => {
				if (feed !== null) {
					feed.stop();
					feed = null;
				}
			};
			return {
				getSnapshot: () => state,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => listeners.delete(listener);
				},
				acquire() {
					consumers += 1;
					startFeed();
					let released = false;
					return () => {
						if (released) return;
						released = true;
						consumers -= 1;
						if (consumers <= 0) stopFeed();
					};
				},
				retry() {
					feed?.retry();
				},
				rebuild() {
					if (feed !== null) feed.retry();
				},
				setPaused(value) {
					if (paused === value) return;
					paused = value;
					try { localStorage.setItem(PAUSE_KEY, value ? "1" : "0"); } catch {}
					if (value) {
						stopFeed();
						emit({ paused: true, mode: "off", source: null, error: null });
					} else {
						emit({ paused: false, mode: "connecting", source: null, error: null });
						startFeed();
					}
				}
			};
		})();
		/**
		 * The float windows. Each window holds an ordered list of one or more
		 * coins; a multi-coin window is a carousel that advances through its
		 * coins on a per-window timer (default 5s, user-editable). Position,
		 * opacity, coin list and interval all persist. Array order is paint
		 * order (last on top).
		 */
		const floatStore = (() => {
			let windows = [];
			const listeners = new Set();
			const notify = () => {
				for (const listener of listeners) listener();
			};
			const persist = () => {
				try { localStorage.setItem(FLOAT_KEY, JSON.stringify(windows)); } catch {}
			};
			const viewportWidth = () => typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1200;
			const cascade = (n) => ({ x: clampX(viewportWidth() - FLOAT_W - 24 - (n % 5) * 26), y: clampY(72 + (n % 5) * 30) });
			const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
			const floatedSymbols = () => new Set(windows.flatMap((w) => w.symbols));
			return {
				getSnapshot: () => windows,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => listeners.delete(listener);
				},
				load() {
					try {
						const valid = new Set(currentCoins().map((c) => c.symbol));
						const arr = JSON.parse(localStorage.getItem(FLOAT_KEY) ?? "[]");
						if (Array.isArray(arr)) {
							windows = arr.map((w) => {
								const raw = Array.isArray(w.symbols) ? w.symbols : (w.symbol ? [w.symbol] : []);
								const symbols = raw.filter((s) => valid.has(s));
								if (symbols.length === 0) return null;
								return {
									id: w.id || makeId(),
									symbols,
									x: clampX(Number.isFinite(w.x) ? w.x : 100),
									y: clampY(Number.isFinite(w.y) ? w.y : 80),
									opacity: Number.isFinite(w.opacity) ? w.opacity : 1
								};
							}).filter(Boolean);
						}
					} catch {}
				},
				openCarousel(symbols) {
					const valid = new Set(currentCoins().map((c) => c.symbol));
					const list = [...new Set(symbols.filter((s) => valid.has(s)))];
					if (list.length === 0) return;
					windows = [...windows, { id: makeId(), symbols: list, ...cascade(windows.length), opacity: 1 }];
					persist();
					notify();
				},
				removeWindow(id) {
					windows = windows.filter((w) => w.id !== id);
					persist();
					notify();
				},
				move(id, x, y) {
					windows = windows.map((w) => w.id === id ? { ...w, x, y } : w);
					notify();
				},
				setOpacity(id, opacity) {
					windows = windows.map((w) => w.id === id ? { ...w, opacity } : w);
					persist();
					notify();
				},
				commit() {
					persist();
				},
				bringToFront(id) {
					const target = windows.find((w) => w.id === id);
					if (target === undefined || windows[windows.length - 1] === target) return;
					windows = [...windows.filter((w) => w.id !== id), target];
					notify();
				},
				prune() {
					const valid = new Set(currentCoins().map((c) => c.symbol));
					let changed = false;
					const next = [];
					for (const w of windows) {
						const symbols = w.symbols.filter((s) => valid.has(s));
						if (symbols.length === 0) { changed = true; continue; }
						if (symbols.length !== w.symbols.length) { changed = true; next.push({ ...w, symbols }); } else next.push(w);
					}
					if (changed) {
						windows = next;
						persist();
						notify();
					}
				}
			};
		})();
		const intervalStore = (() => {
			let value = DEFAULT_INTERVAL;
			try { const v = parseInt(localStorage.getItem(INTERVAL_KEY) ?? "", 10); if (Number.isFinite(v)) value = Math.max(1, Math.min(120, v)); } catch {}
			const listeners = new Set();
			return {
				getSnapshot: () => value,
				subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
				set(v) { value = Math.max(1, Math.min(120, v)); try { localStorage.setItem(INTERVAL_KEY, String(value)); } catch {} for (const l of listeners) l(); }
			};
		})();
		coinStore.subscribe(() => {
			feedManager.rebuild();
			floatStore.prune();
		});
		//#endregion

		//#region components
		function TickerIcon({ size = 22, className }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				className,
				"aria-hidden": true,
				children: [
					(0, react_jsx_runtime.jsx)("path", { d: "M4 20h16", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" }),
					(0, react_jsx_runtime.jsx)("rect", { x: 6, y: 9, width: 3.4, height: 7, rx: 1, fill: "currentColor" }),
					(0, react_jsx_runtime.jsx)("path", { d: "M7.7 6v3M7.7 16v2", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" }),
					(0, react_jsx_runtime.jsx)("rect", { x: 14.6, y: 5, width: 3.4, height: 8, rx: 1, fill: "currentColor" }),
					(0, react_jsx_runtime.jsx)("path", { d: "M16.3 3v2M16.3 13v3", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" })
				]
			});
		}
		function PowerGlyph({ size = 14 }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": true,
				children: [
					(0, react_jsx_runtime.jsx)("path", { d: "M12 3v8", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" }),
					(0, react_jsx_runtime.jsx)("path", { d: "M6.3 6.3a8 8 0 1 0 11.4 0", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" })
				]
			});
		}
		function SelectGlyph() {
			return (0, react_jsx_runtime.jsxs)("svg", {
				width: 14,
				height: 14,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": true,
				children: [
					(0, react_jsx_runtime.jsx)("rect", { x: 3, y: 4, width: 7, height: 7, rx: 1.8, stroke: "currentColor", strokeWidth: 1.7 }),
					(0, react_jsx_runtime.jsx)("path", { d: "M4.8 7.4l1.4 1.4 2.4-2.6", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" }),
					(0, react_jsx_runtime.jsx)("path", { d: "M14 6h7M14 12h7M14 18h7M3 15h7M3 19h7", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" })
				]
			});
		}
		function GearGlyph() {
			return (0, react_jsx_runtime.jsxs)("svg", {
				width: 14,
				height: 14,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": true,
				children: [
					(0, react_jsx_runtime.jsx)("circle", { cx: 12, cy: 12, r: 3.2, stroke: "currentColor", strokeWidth: 1.7 }),
					(0, react_jsx_runtime.jsx)("path", { d: "M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" })
				]
			});
		}
		function StatusDot({ mode }) {
			return (0, react_jsx_runtime.jsx)("span", { className: "ctk_status", "data-mode": mode, children: (0, react_jsx_runtime.jsx)("span", { className: "ctk_dot" }) });
		}
		function CoinRow({ coin, quote, selectMode, selected, onToggleSelect }) {
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "ctk_row",
				"data-select": selectMode,
				onClick: selectMode ? onToggleSelect : undefined,
				children: [
					selectMode
						? (0, react_jsx_runtime.jsx)("span", { className: "ctk_check", "data-on": selected, "aria-hidden": true, children: selected ? "✓" : "" })
						: (0, react_jsx_runtime.jsx)("span", { className: "ctk_badge", "data-symbol": coin.symbol, "aria-hidden": true, children: coin.symbol }),
					(0, react_jsx_runtime.jsxs)("span", { className: "ctk_names", children: [
						(0, react_jsx_runtime.jsx)("span", { className: "ctk_symbol", children: coin.symbol }),
						(0, react_jsx_runtime.jsx)("span", { className: "ctk_name", children: coin.name })
					] }),
					(0, react_jsx_runtime.jsxs)("span", { className: "ctk_values", children: [
						quote !== undefined
							? (0, react_jsx_runtime.jsx)("span", { className: "ctk_price", "data-dir": quote.dir ?? undefined, children: formatPrice(quote.price) }, quote.flash)
							: (0, react_jsx_runtime.jsx)("span", { className: "ctk_price ctk_placeholder", children: "…" }),
						quote !== undefined && (0, react_jsx_runtime.jsx)("span", { className: "ctk_change", "data-up": quote.change >= 0, children: formatChange(quote.change) })
					] })
				]
			});
		}
		function ManagePanel({ t, coins, onDone }) {
			const [symbol, setSymbol] = react.useState("");
			const [name, setName] = react.useState("");
			const [gecko, setGecko] = react.useState("");
			const [error, setError] = react.useState(null);
			const interval = react.useSyncExternalStore(intervalStore.subscribe, intervalStore.getSnapshot);
			const submit = () => {
				const s = symbol.trim().toUpperCase();
				if (!s) { setError(t("emptySymbol")); return; }
				if (coins.some((c) => c.symbol === s)) { setError(t("duplicate")); return; }
				coinStore.add({ symbol: s, name: name.trim(), gecko: gecko.trim() });
				setSymbol("");
				setName("");
				setGecko("");
				setError(null);
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "ctk_manage",
				children: [
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_manage_head", children: [
						(0, react_jsx_runtime.jsx)("span", { className: "ctk_manage_title", children: t("manage") }),
						(0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_retry", onClick: onDone, children: t("done") })
					] }),
					(0, react_jsx_runtime.jsx)("div", {
						className: "ctk_manage_list",
						children: coins.map((c) => (0, react_jsx_runtime.jsxs)("div", {
							className: "ctk_manage_row",
							children: [
								(0, react_jsx_runtime.jsx)("span", { className: "ctk_badge", "data-symbol": c.symbol, "aria-hidden": true, children: c.symbol }),
								(0, react_jsx_runtime.jsxs)("span", { className: "ctk_names", children: [
									(0, react_jsx_runtime.jsx)("span", { className: "ctk_symbol", children: c.symbol }),
									(0, react_jsx_runtime.jsx)("span", { className: "ctk_name", children: c.name })
								] }),
								(0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_float_close", title: t("removeTip"), "aria-label": t("removeTip"), onClick: () => coinStore.remove(c.symbol), children: "×" })
							]
						}, c.symbol))
					}),
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_manage_form", children: [
						(0, react_jsx_runtime.jsx)("input", { className: "ctk_input", placeholder: t("symbolPlaceholder"), value: symbol, onChange: (e) => setSymbol(e.target.value) }),
						(0, react_jsx_runtime.jsx)("input", { className: "ctk_input", placeholder: t("namePlaceholder"), value: name, onChange: (e) => setName(e.target.value) }),
						(0, react_jsx_runtime.jsx)("input", { className: "ctk_input", placeholder: t("geckoPlaceholder"), value: gecko, onChange: (e) => setGecko(e.target.value) }),
						error !== null && (0, react_jsx_runtime.jsx)("div", { className: "ctk_manage_err", children: error }),
						(0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_retry", onClick: submit, children: t("add") })
					] }),
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_manage_interval", children: [
						(0, react_jsx_runtime.jsx)("span", { children: t("manageInterval") }),
						(0, react_jsx_runtime.jsx)(IntervalInput, { value: interval, onCommit: (v) => intervalStore.set(v) }),
						(0, react_jsx_runtime.jsx)("span", { children: t("seconds") })
					] })
				]
			});
		}
		function TickerBody({ useTabInfo, t }) {
			const { tab } = useTabInfo();
			const state = react.useSyncExternalStore(feedManager.subscribe, feedManager.getSnapshot);
			const windows = react.useSyncExternalStore(floatStore.subscribe, floatStore.getSnapshot);
			const coins = react.useSyncExternalStore(coinStore.subscribe, coinStore.getSnapshot);
			const [manageMode, setManageMode] = react.useState(false);
			const [selectMode, setSelectMode] = react.useState(false);
			const [selected, setSelected] = react.useState(() => new Set());
			react.useEffect(() => {
				if (!tab.visible) return;
				return feedManager.acquire();
			}, [tab.visible]);
			const statusText = state.paused ? t("off")
				: state.mode === "ws" ? state.source + " · " + t("live")
				: state.mode === "poll" ? state.source + " · " + t("polling")
				: state.mode === "connecting" ? t("connecting")
				: t("offline");
			const toggleSelect = (symbol) => setSelected((prev) => {
				const next = new Set(prev);
				if (next.has(symbol)) next.delete(symbol); else next.add(symbol);
				return next;
			});
			const exitSelect = () => {
				setSelectMode(false);
				setSelected(new Set());
			};
			const floatSelected = () => {
				floatStore.openCarousel([...selected]);
				exitSelect();
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "ctk_root",
				children: [
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_header", children: [
						(0, react_jsx_runtime.jsx)("span", { className: "ctk_title", children: manageMode ? t("manage") : t("title") }),
						(0, react_jsx_runtime.jsxs)("span", { className: "ctk_headright", children: [
							!manageMode && !selectMode && (0, react_jsx_runtime.jsxs)("span", { className: "ctk_status", "data-mode": state.mode, children: [
								(0, react_jsx_runtime.jsx)("span", { className: "ctk_dot" }),
								statusText
							] }),
							!manageMode && (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ctk_iconbtn",
								"data-on": selectMode,
								title: t("selectTip"),
								"aria-pressed": selectMode,
								onClick: () => (selectMode ? exitSelect() : setSelectMode(true)),
								children: (0, react_jsx_runtime.jsx)(SelectGlyph, {})
							}),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ctk_iconbtn",
								"data-on": manageMode,
								title: t("manageTip"),
								"aria-pressed": manageMode,
								onClick: () => { setManageMode((v) => !v); exitSelect(); },
								children: (0, react_jsx_runtime.jsx)(GearGlyph, {})
							}),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ctk_power",
								"data-on": !state.paused,
								title: state.paused ? t("powerOn") : t("powerOff"),
								"aria-pressed": !state.paused,
								onClick: () => feedManager.setPaused(!state.paused),
								children: (0, react_jsx_runtime.jsx)(PowerGlyph, {})
							})
						] })
					] }),
					selectMode && !manageMode && (0, react_jsx_runtime.jsxs)("div", { className: "ctk_selbar", children: [
						(0, react_jsx_runtime.jsx)("span", { children: t("selected") + " " + selected.size }),
						(0, react_jsx_runtime.jsxs)("span", { className: "ctk_selbar_btns", children: [
							(0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_retry", disabled: selected.size === 0, onClick: floatSelected, children: t("floatSelected") }),
							(0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_retry", onClick: exitSelect, children: t("cancel") })
						] })
					] }),
					manageMode
						? (0, react_jsx_runtime.jsx)(ManagePanel, { t, coins, onDone: () => setManageMode(false) })
						: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							(0, react_jsx_runtime.jsx)("div", {
								className: "ctk_list",
								children: coins.map((coin) => (0, react_jsx_runtime.jsx)(CoinRow, {
									coin,
									quote: state.quotes[coin.symbol],
									selectMode,
									selected: selected.has(coin.symbol),
									onToggleSelect: () => toggleSelect(coin.symbol)
								}, coin.symbol))
							}),
							state.mode === "offline" && !state.paused && (0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_retry", onClick: () => feedManager.retry(), children: t("retry") })
						] }),
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_footer", children: [
						(0, react_jsx_runtime.jsx)("span", { children: state.paused ? t("off") : state.updatedAt > 0 ? t("updated") + " " + new Date(state.updatedAt).toLocaleTimeString() : t("waiting") }),
						(0, react_jsx_runtime.jsx)("span", { children: t("unit") })
					] })
				]
			});
		}
		function IntervalInput({ value, onCommit }) {
			const [draft, setDraft] = react.useState(String(value));
			react.useEffect(() => { setDraft(String(value)); }, [value]);
			const commit = () => {
				const v = parseInt(draft, 10);
				if (Number.isFinite(v)) onCommit(Math.max(1, Math.min(120, v)));
				else setDraft(String(value));
			};
			return (0, react_jsx_runtime.jsx)("input", {
				className: "ctk_float_intinput",
				type: "number",
				min: 1,
				max: 120,
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				onBlur: commit,
				onKeyDown: (e) => { if (e.key === "Enter") { commit(); e.currentTarget.blur(); } }
			});
		}
		function FloatWindow({ win, state, t }) {
			const cardRef = react.useRef(null);
			const dragRef = react.useRef(null);
			const [index, setIndex] = react.useState(0);
			const interval = react.useSyncExternalStore(intervalStore.subscribe, intervalStore.getSnapshot);
			const symbols = win.symbols;
			const count = symbols.length;
			const carousel = count > 1;
			const safeIndex = count > 0 ? index % count : 0;
			const currentSymbol = symbols[safeIndex];
			const coin = currentCoins().find((c) => c.symbol === currentSymbol);
			const quote = state.quotes[currentSymbol];
			react.useEffect(() => {
				if (!carousel) return;
				const ms = Math.max(1, interval || DEFAULT_INTERVAL) * 1000;
				const timer = setInterval(() => setIndex((i) => i + 1), ms);
				return () => clearInterval(timer);
			}, [carousel, interval, symbols.join(",")]);
			const onPointerDown = (event) => {
				if (event.button !== 0) return;
				floatStore.bringToFront(win.id);
				dragRef.current = { id: event.pointerId, dx: event.clientX - win.x, dy: event.clientY - win.y, x: win.x, y: win.y };
				event.currentTarget.setPointerCapture(event.pointerId);
			};
			const onPointerMove = (event) => {
				const drag = dragRef.current;
				if (drag === null || drag.id !== event.pointerId) return;
				drag.x = clampX(event.clientX - drag.dx);
				drag.y = clampY(event.clientY - drag.dy);
				const el = cardRef.current;
				if (el !== null) {
					el.style.left = drag.x + "px";
					el.style.top = drag.y + "px";
				}
			};
			const onPointerUp = (event) => {
				const drag = dragRef.current;
				if (drag === null || drag.id !== event.pointerId) return;
				dragRef.current = null;
				floatStore.move(win.id, drag.x, drag.y);
				floatStore.commit();
			};
			if (coin === undefined) return null;
			const srcText = state.paused ? t("off") : state.mode === "ws" ? t("live") : state.mode === "poll" ? t("polling") : state.mode === "offline" ? t("offline") : "…";
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "ctk_float",
				ref: cardRef,
				style: { left: win.x + "px", top: win.y + "px", opacity: win.opacity ?? 1 },
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						className: "ctk_float_head",
						onPointerDown,
						onPointerMove,
						onPointerUp,
						children: [
							(0, react_jsx_runtime.jsx)("span", { className: "ctk_badge", "data-symbol": coin.symbol, "aria-hidden": true, children: coin.symbol }),
							(0, react_jsx_runtime.jsxs)("span", { className: "ctk_float_names", children: [
								(0, react_jsx_runtime.jsx)("span", { className: "ctk_float_sym", children: "当前模型" }),
								(0, react_jsx_runtime.jsx)("span", { className: "ctk_float_name", children: coin.name })
							] }),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ctk_float_close",
								title: t("floatClose"),
								"aria-label": t("floatClose"),
								onPointerDown: (event) => event.stopPropagation(),
								onClick: () => floatStore.removeWindow(win.id),
								children: "×"
							})
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_float_body", children: [
						quote !== undefined
							? (0, react_jsx_runtime.jsx)("div", { className: "ctk_float_price", "data-dir": quote.dir ?? undefined, children: formatPrice(quote.price) }, quote.flash)
							: (0, react_jsx_runtime.jsx)("div", { className: "ctk_float_price ctk_placeholder", children: "…" }),
						(0, react_jsx_runtime.jsxs)("div", { className: "ctk_float_meta", children: [
							quote !== undefined && (0, react_jsx_runtime.jsx)("span", { className: "ctk_change", "data-up": quote.change >= 0, children: formatChange(quote.change) }),
							state.mode === "offline" && !state.paused && (0, react_jsx_runtime.jsx)("button", { type: "button", className: "ctk_float_retry", onClick: () => feedManager.retry(), children: t("retry") }),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ctk_float_power",
								"data-on": !state.paused,
								title: state.paused ? t("powerOn") : t("powerOff"),
								"aria-pressed": !state.paused,
								onClick: () => feedManager.setPaused(!state.paused),
								children: (0, react_jsx_runtime.jsx)(PowerGlyph, { size: 12 })
							}),
							(0, react_jsx_runtime.jsxs)("span", { className: "ctk_float_src", children: [
								(0, react_jsx_runtime.jsx)(StatusDot, { mode: state.mode }),
								srcText
							] })
						] })
					] }),
					carousel && (0, react_jsx_runtime.jsxs)("div", { className: "ctk_float_dots", children: [
						symbols.map((s, i) => (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ctk_float_dot",
							"data-on": i === safeIndex,
							title: s,
							"aria-label": s,
							onClick: () => setIndex(i)
						}, s)),
						(0, react_jsx_runtime.jsx)("span", { className: "ctk_float_count", children: (safeIndex + 1) + " / " + count })
					] }),
					(0, react_jsx_runtime.jsxs)("div", { className: "ctk_float_opacity", children: [
						(0, react_jsx_runtime.jsx)("span", { className: "ctk_float_oplabel", children: t("opacity") }),
						(0, react_jsx_runtime.jsx)("input", {
							type: "range",
							className: "ctk_float_oprange",
							min: 0.2,
							max: 1,
							step: 0.05,
							value: win.opacity ?? 1,
							"aria-label": t("opacity"),
							onChange: (e) => floatStore.setOpacity(win.id, parseFloat(e.target.value))
						})
					] })
				]
			});
		}
		function FloatLayer({ t }) {
			const windows = react.useSyncExternalStore(floatStore.subscribe, floatStore.getSnapshot);
			const state = react.useSyncExternalStore(feedManager.subscribe, feedManager.getSnapshot);
			react.useSyncExternalStore(coinStore.subscribe, coinStore.getSnapshot);
			const hasWindows = windows.length > 0;
			react.useEffect(() => {
				if (!hasWindows) return;
				return feedManager.acquire();
			}, [hasWindows]);
			if (!hasWindows) return null;
			return (0, react_jsx_runtime.jsx)("div", {
				className: "ctk_floatlayer",
				children: windows.map((win) => (0, react_jsx_runtime.jsx)(FloatWindow, { win, state, t }, win.id))
			});
		}
		//#endregion

		//#region plugin entry
		const inject = ["slots", "locale", "sidebarRightTabs"];
		function apply(ctx) {
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.locale.register(NS, { zh, en }), "crypto-ticker: dictionaries");
			ctx.effect(() => ctx.sidebarRightTabs.register({
				id: TYPE_ID,
				kind: KIND,
				keepMounted: true,
				title: () => t("title"),
				guide: [{
					id: "main",
					title: () => t("guideTitle"),
					description: () => t("guideDesc"),
					order: 60,
					icon: TickerIcon
				}]
			}), "crypto-ticker: tab type");
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: TYPE_ID,
				locale: NS
			}, TickerBody)), "crypto-ticker: tab body");
			if (typeof document !== "undefined") {
				ctx.effect(() => {
					coinStore.load();
					floatStore.load();
					const host = document.createElement("div");
					host.dataset.pluginFloat = "dsh-plugin-crypto-ticker";
					document.body.appendChild(host);
					const root = react_dom_client.createRoot(host);
					root.render((0, react_jsx_runtime.jsx)(FloatLayer, { t }));
					return () => {
						root.unmount();
						host.remove();
					};
				}, "crypto-ticker: float layer");
			}
		}
		//#endregion

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
