<script setup lang="ts">
import { useNav } from "@slidev/client";
import { computed } from "vue";
import { Progress } from "@ktbhealth/ui/vue";

const { currentSlideNo, total } = useNav();
const percent = computed(() =>
	total.value ? (currentSlideNo.value / total.value) * 100 : 0,
);
</script>

<template>
	<div class="ktb-slide-footer">
		<Progress :model-value="percent" class="ktb-slide-progress" />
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
	width: 100%;
	border-radius: 9999px;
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
