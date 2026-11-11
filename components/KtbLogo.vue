<script setup lang="ts">
// KTB Health logo, same as the landing page header: the lucide "book-plus"
// icon (ISC license) on a rounded primary tile, next to the bold wordmark.
withDefaults(defineProps<{ size?: "sm" | "lg" }>(), { size: "sm" });

const BOOK_PLUS = [
	"M12 7v6",
	"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
	"M9 10h6",
];
</script>

<template>
	<div :class="['flex items-center', size === 'lg' ? 'gap-4' : 'gap-2.5']">
		<div
			:class="[
				'flex items-center justify-center bg-primary text-white',
				size === 'lg' ? 'h-16 w-16 rounded-2xl' : 'h-10 w-10 rounded-[10px]',
			]"
		>
			<svg
				viewBox="0 0 24 24"
				:class="size === 'lg' ? 'h-10 w-10' : 'h-6 w-6'"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path v-for="d in BOOK_PLUS" :key="d" :d="d" />
			</svg>
		</div>
		<div :class="['font-bold tracking-tight', size === 'lg' ? 'text-5xl' : 'text-xl']">KTB Health</div>
	</div>
</template>
