import type { AppContext } from '@slidev/types'
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Badge,
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
	Progress,
	Separator,
} from '@ktbhealth/ui/vue'

/**
 * Globally register the KTB ui-vue components used by the deck.
 * Slidev auto-imports nothing from node_modules, so slides.md can use
 * <Badge>, <Card>, <Avatar> etc. directly.
 */
export default function setup({ app }: AppContext) {
	for (const [name, component] of Object.entries({
		Avatar,
		AvatarFallback,
		AvatarImage,
		Badge,
		Card,
		CardContent,
		CardDescription,
		CardFooter,
		CardHeader,
		CardTitle,
		Progress,
		Separator,
	})) {
		app.component(name, component as never)
	}
}
