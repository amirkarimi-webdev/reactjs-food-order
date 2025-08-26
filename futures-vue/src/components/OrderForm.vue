<script setup>
import { ref } from 'vue'

const tab = ref('limit')
const price = ref('')
const amount = ref('')

function submit(side) {
	console.log('submit', tab.value, side, { price: price.value, amount: amount.value })
}
</script>

<template>
	<div class="form">
		<div class="tabs">
			<button :class="{ active: tab==='limit' }" @click="tab='limit'">Limit</button>
			<button :class="{ active: tab==='market' }" @click="tab='market'">Market</button>
		</div>
		<div class="fields">
			<div class="field" v-if="tab==='limit'">
				<label>Price (USDT)</label>
				<input v-model="price" placeholder="0.0" />
			</div>
			<div class="field">
				<label>Amount (BTC)</label>
				<input v-model="amount" placeholder="0.000" />
			</div>
		</div>
		<div class="actions">
			<button class="buy" @click="submit('buy')">Buy/Long</button>
			<button class="sell" @click="submit('sell')">Sell/Short</button>
		</div>
	</div>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 8px; }
.tabs { display: flex; gap: 6px; }
.tabs button { background: #0b0e11; border: 1px solid #1f262c; color: #eaecef; padding: 6px 8px; border-radius: 4px; cursor: pointer; }
.tabs .active { background: #111418; }
.fields { display: grid; gap: 8px; }
.field { display: grid; gap: 4px; font-size: 12px; }
.field input { background: #0b0e11; border: 1px solid #1f262c; color: #eaecef; padding: 8px; border-radius: 4px; }
.actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.actions .buy { background: #2ebd85; border: none; color: #0b0e11; padding: 10px 8px; border-radius: 4px; cursor: pointer; font-weight: 600; }
.actions .sell { background: #ff5050; border: none; color: #0b0e11; padding: 10px 8px; border-radius: 4px; cursor: pointer; font-weight: 600; }
</style>