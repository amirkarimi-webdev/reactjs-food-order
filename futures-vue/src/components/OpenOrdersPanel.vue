<script setup>
const rows = []
</script>

<template>
	<div class="panel">
		<table>
			<thead>
				<tr>
					<th>Time</th>
					<th>Symbol</th>
					<th>Side</th>
					<th>Price</th>
					<th>Size</th>
				</tr>
			</thead>
			<tbody>
				<tr v-if="!rows.length">
					<td colspan="5" class="empty">No open orders</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>

<style scoped>
.panel table { width: 100%; border-collapse: collapse; font-size: 12px; }
.panel th, .panel td { text-align: left; padding: 6px; border-bottom: 1px solid #1f262c; }
.empty { text-align: center; color: #8b949e; }
</style>