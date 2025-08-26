import { defineStore } from 'pinia'

const FUTURES_WS_BASE = 'wss://fstream.binance.com/stream'

export const useMarketStore = defineStore('market', {
	state: () => ({
		symbol: 'btcusdt',
		orderBook: {
			bids: [], // { price: number, qty: number }
			asks: []  // { price: number, qty: number }
		},
		trades: [], // { price, qty, time, isSell }
		candles: [], // [{ time, open, high, low, close }]
		_ws: null,
		_connected: false
	}),
	actions: {
		connect() {
			if (this._connected) return
			const streams = [
				`${this.symbol}@depth10@100ms`,
				`${this.symbol}@trade`,
				`${this.symbol}@kline_1m`
			].join('/')
			const url = `${FUTURES_WS_BASE}?streams=${streams}`
			this._ws = new WebSocket(url)
			this._ws.onopen = () => {
				this._connected = true
			}
			this._ws.onclose = () => {
				this._connected = false
				this._ws = null
			}
			this._ws.onerror = () => {}
			this._ws.onmessage = (ev) => {
				try {
					const payload = JSON.parse(ev.data)
					if (!payload || !payload.stream) return
					const streamId = payload.stream
					const data = payload.data

					if (streamId.includes('@depth10')) {
						this._applyOrderBookSnapshot(data)
						return
					}
					if (streamId.includes('@trade')) {
						this._applyTrade(data)
						return
					}
					if (streamId.includes('@kline_1m')) {
						this._applyKline(data)
						return
					}
				} catch (e) {
					// ignore malformed
				}
			}
		},
		disconnect() {
			if (this._ws) {
				this._ws.close()
				this._ws = null
				this._connected = false
			}
		},
		_applyOrderBookSnapshot(snapshot) {
			const mapLevels = (rows) => rows.map(([price, qty]) => ({
				price: Number(price),
				qty: Number(qty)
			}))
			this.orderBook = {
				bids: mapLevels(snapshot.bids || snapshot.b || []),
				asks: mapLevels(snapshot.asks || snapshot.a || [])
			}
		},
		_applyTrade(t) {
			const trade = {
				price: Number(t.p),
				qty: Number(t.q),
				time: t.T,
				isSell: Boolean(t.m) // true if buyer is maker -> sell trade
			}
			this.trades.unshift(trade)
			if (this.trades.length > 200) this.trades.length = 200
		},
		_applyKline(klineEvent) {
			const k = klineEvent.k
			if (!k) return
			const timeSec = Math.floor(k.t / 1000)
			const candle = {
				time: timeSec,
				open: Number(k.o),
				high: Number(k.h),
				low: Number(k.l),
				close: Number(k.c)
			}
			const last = this.candles[this.candles.length - 1]
			if (last && last.time === candle.time) {
				this.candles[this.candles.length - 1] = candle
			} else if (!last || candle.time > last.time) {
				this.candles.push(candle)
				if (this.candles.length > 1000) {
					this.candles.splice(0, this.candles.length - 1000)
				}
			}
		}
	}
})