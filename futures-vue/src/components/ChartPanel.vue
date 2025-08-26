<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import { createChart } from 'lightweight-charts'
import { useMarketStore } from '@/stores/market'

const market = useMarketStore()

let chart, series

onMounted(() => {
	const container = document.getElementById('lw-chart')
	chart = createChart(container, {
		layout: { background: { color: '#0e1116' }, textColor: '#eaecef' },
		grid: { vertLines: { color: '#1f262c' }, horzLines: { color: '#1f262c' } },
		crosshair: { mode: 1 },
		rightPriceScale: { borderColor: '#1f262c' },
		timeScale: { borderColor: '#1f262c' }
	})
	series = chart.addCandlestickSeries({ upColor: '#2ebd85', downColor: '#ff5050', borderVisible: false, wickUpColor: '#2ebd85', wickDownColor: '#ff5050' })
	if (market.candles.length) series.setData(market.candles)
})

onBeforeUnmount(() => {
	if (chart) { chart.remove() }
})

watch(() => market.candles, (val) => {
	if (!series) return
	if (!val || !val.length) return
	series.setData(val)
}, { deep: true })
</script>

<template>
	<div id="lw-chart" class="chart-root"></div>
</template>

<style scoped>
.chart-root { width: 100%; height: 100%; min-height: 420px; }
</style>