<script setup lang="ts">
// KTB Health logo in the top-right corner of every slide except the cover,
// where the large logo replaces the title. `slide-top` is rendered inside
// each slide, so the logo also shows up in PDF/PNG exports (unlike
// global-bottom, which is hidden in print).
import { useSlideContext } from "@slidev/client";
import KtbLogo from "./components/KtbLogo.vue";

const { $page } = useSlideContext();
</script>

<template>
	<KtbLogo v-if="$page !== 1" class="pointer-events-none absolute right-14 top-12 z-10" />
</template>
