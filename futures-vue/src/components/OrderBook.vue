<script setup>
import { computed } from 'vue'
import { useMarketStore } from '@/stores/market'

const market = useMarketStore()

const asks = computed(() => [...(market.orderBook.asks || [])].sort((a, b) => a.price - b.price))
const bids = computed(() => [...(market.orderBook.bids || [])].sort((a, b) => b.price - a.price))
</script>

<template>
	<div class="ob">
		<div class="header">
			<span>Price (USDT)</span>
			<span>Size (BTC)</span>
		</div>
		<div class="asks">
			<div v-for="(l, idx) in asks" :key="'a'+idx" class="row ask">
				<span class="price">{{ l.price.toFixed(1) }}</span>
				<span class="qty">{{ l.qty.toFixed(4) }}</span>
			</div>
		</div>
		<div class="bids">
			<div v-for="(l, idx) in bids" :key="'b'+idx" class="row bid">
				<span class="price">{{ l.price.toFixed(1) }}</span>
				<span class="qty">{{ l.qty.toFixed(4) }}</span>
			</div>
		</div>
	</div>
</template>

<style scoped>
.ob { display: flex; flex-direction: column; gap: 8px; }
.header { display: grid; grid-template-columns: 1fr 1fr; font-size: 12px; color: #8b949e; padding: 0 4px; }
.row { display: grid; grid-template-columns: 1fr 1fr; padding: 2px 4px; font-variant-numeric: tabular-nums; }
.price { justify-self: start; }
.qty { justify-self: end; }
.ask { background: rgba(255, 80, 80, 0.05); }
.bid { background: rgba(46, 189, 133, 0.07); }
.asks, .bids { display: grid; gap: 2px; }
</style>