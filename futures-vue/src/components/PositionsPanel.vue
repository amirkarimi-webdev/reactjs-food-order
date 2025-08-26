<script setup>
const rows = []
</script>

<template>
	<div class="panel">
		<table>
			<thead>
				<tr>
					<th>Symbol</th>
					<th>Size</th>
					<th>Entry</th>
					<th>Mark</th>
					<th>PNL</th>
				</tr>
			</thead>
			<tbody>
				<tr v-if="!rows.length">
					<td colspan="5" class="empty">No positions</td>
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