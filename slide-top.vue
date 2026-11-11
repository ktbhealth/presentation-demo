<script setup lang="ts">
// KTB Health logo (same as the landing page header) in the top-right corner
// of every slide. `slide-top` is rendered inside each slide, so the logo also
// shows up in PDF/PNG exports (unlike global-bottom, which is hidden in print).
// Icon: lucide "book-plus" (ISC license).
const BOOK_PLUS = [
	"M12 7v6",
	"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
	"M9 10h6",
];
</script>

<template>
	<div class="pointer-events-none absolute right-14 top-12 z-10 flex items-center gap-2.5">
		<div class="flex h-10 w-10 items-center justify-center rounded-[10px] bg-primary text-white">
			<svg
				viewBox="0 0 24 24"
				class="h-6 w-6"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path v-for="d in BOOK_PLUS" :key="d" :d="d" />
			</svg>
		</div>
		<div class="text-xl font-bold tracking-tight">KTB Health</div>
	</div>
</template>
