<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useMarketStore } from '@/stores/market'
import OrderBook from '@/components/OrderBook.vue'
import TradesFeed from '@/components/TradesFeed.vue'
import ChartPanel from '@/components/ChartPanel.vue'
import OrderForm from '@/components/OrderForm.vue'
import PositionsPanel from '@/components/PositionsPanel.vue'
import OpenOrdersPanel from '@/components/OpenOrdersPanel.vue'

const market = useMarketStore()

onMounted(() => market.connect())
onBeforeUnmount(() => market.disconnect())
</script>

<template>
	<div class="page">
		<header class="topbar">BTCUSDT Perpetual</header>
		<div class="grid">
			<aside class="left">
				<section class="orderbook"><OrderBook /></section>
				<section class="trades"><TradesFeed /></section>
			</aside>
			<main class="center">
				<section class="chart"><ChartPanel /></section>
				<section class="order-form"><OrderForm /></section>
			</main>
			<aside class="right">
				<section class="positions"><PositionsPanel /></section>
				<section class="open-orders"><OpenOrdersPanel /></section>
			</aside>
		</div>
	</div>
</template>

<style scoped>
.page {
	height: 100vh;
	display: flex;
	flex-direction: column;
	background: #0b0e11;
	color: #eaecef;
}
.topbar {
	height: 48px;
	display: flex;
	align-items: center;
	padding: 0 16px;
	border-bottom: 1px solid #1f262c;
	background: #111418;
	font-weight: 600;
}
.grid {
	flex: 1;
	display: grid;
	grid-template-columns: 320px 1fr 360px;
	gap: 8px;
	padding: 8px;
}
.left, .center, .right {
	display: flex;
	flex-direction: column;
	gap: 8px;
}
section {
	background: #0e1116;
	border: 1px solid #1f262c;
	border-radius: 6px;
	padding: 8px;
	min-height: 120px;
}
.chart {
	min-height: 420px;
}
.order-form {
	min-height: 240px;
}
.positions, .open-orders {
	flex: 1;
}
</style>
