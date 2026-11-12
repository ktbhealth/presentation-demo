import { defineConfig } from "vite";

// Slidev merges this into its Vite config.
//
// Sharing the deck over ngrok (`ngrok http 3030`) has to use the dev server:
// presenter sync (viewers follow the presenter's slide) goes through it, a
// static build does not sync.
export default defineConfig({
	server: {
		// A leading dot matches any subdomain, so random tunnel names work.
		allowedHosts: [".ngrok-free.dev", ".ngrok-free.app", ".ngrok.app"],
	},
	// Pre-bundle the heavy icon/primitive libraries pulled in by
	// @ktbhealth/ui/vue. Served raw, one page load was ~3000 requests (1715
	// from lucide-vue-next, 588 from reka-ui) and a couple of viewers blew
	// the free ngrok limit of 4000 requests/minute; now it is ~700.
	optimizeDeps: { include: ["lucide-vue-next", "reka-ui"] },
});
