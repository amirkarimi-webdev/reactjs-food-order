<script setup>
import { computed } from 'vue'
import { useMarketStore } from '@/stores/market'

const market = useMarketStore()
const trades = computed(() => market.trades)
</script>

<template>
	<div class="trades">
		<div class="row head">
			<span>Time</span>
			<span>Price</span>
			<span>Qty</span>
		</div>
		<div class="body">
			<div v-for="(t, i) in trades" :key="i" class="row" :class="t.isSell ? 'sell' : 'buy'">
				<span>{{ new Date(t.time).toLocaleTimeString() }}</span>
				<span>{{ t.price.toFixed(1) }}</span>
				<span>{{ t.qty.toFixed(4) }}</span>
			</div>
		</div>
	</div>
</template>

<style scoped>
.trades { display: flex; flex-direction: column; gap: 6px; }
.row { display: grid; grid-template-columns: 1fr 1fr 1fr; font-size: 12px; padding: 2px 4px; font-variant-numeric: tabular-nums; }
.head { color: #8b949e; }
.buy { color: #2ebd85; }
.sell { color: #ff5050; }
.body { display: grid; gap: 2px; max-height: 220px; overflow: auto; }
</style>