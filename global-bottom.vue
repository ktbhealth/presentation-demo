<script setup lang="ts">
import { useNav } from "@slidev/client";

const { currentSlideNo, total } = useNav();
</script>

<template>
	<div class="ktb-slide-footer">
		<div
			class="ktb-slide-progress"
			:style="{ width: `${(currentSlideNo / total) * 100}%` }"
		/>
		<div class="ktb-slide-page">{{ currentSlideNo }} / {{ total }}</div>
	</div>
</template>

<style scoped>
.ktb-slide-footer {
	position: fixed;
	right: 1.25rem;
	bottom: 0.9rem;
	left: 1.25rem;
	pointer-events: none;
	z-index: 30;
}

.ktb-slide-progress {
	position: absolute;
	left: 0;
	bottom: 0;
	height: 3px;
	background: var(--ktb-primary, #4f46e5);
	border-radius: 9999px;
	transition: width 300ms ease;
}

.ktb-slide-page {
	position: absolute;
	right: 0;
	bottom: 0.55rem;
	font-family: var(--ktb-font-sans, sans-serif);
	font-size: 0.7rem;
	font-weight: 500;
	letter-spacing: 0.04em;
	color: var(--ktb-muted-foreground, #666);
	font-variant-numeric: tabular-nums;
}

@media print {
	.ktb-slide-footer {
		display: none;
	}
}
</style>
