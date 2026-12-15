import { defineLocale } from "../utilities/i18n";

export default defineLocale({
	config: {
		name: "English",
		flag: "🇬🇧",
	},
	translations: {
		"nav.home": "Home",
		"nav.themes": "Themes",
		"nav.palette": "Palette",
		"nav.create": "Create",
		"nav.collections": "Collections",
		"nav.collection.photography": "Photography",
		"nav.collection.made-with": "Made with Rosé Pine",
		"nav.language": "Language",
		"nav.resources": "Resources",
		"nav.resource.create": "Create a theme",
		"nav.resource.submit": "Submit your theme",
		"nav.resource.translate": "Add a translation",
		"nav.social": "Social",
		"nav.header_label": "Primary",
		"nav.footer_label": "Secondary",

		"command.trigger": "Open command menu",
		"command.title": "Command menu",
		"command.description": "Global site search",
		"command.search_placeholder": "Search pages, themes and palette...",
		"command.close": "Close command menu",
		"command.empty_results": "No results found",
		"command.feeling_lucky": "Feeling lucky",
		"command.recent_themes": "Recently updated themes",
		"command.pages": "Pages",
		"command.community": "Community",

		"home.title": "Something beautiful",
		"home.description":
			"All natural pine, faux fur and a bit of soho vibes for the classy minimalist.",
		"home.primary_action": "Explore themes",
		"home.feature.colours_and_community.title": "Colours & community",
		"home.feature.colours_and_community.description":
			"Rosé Pine is an elegant palette featured in over {{REPOS_COUNT}} of your favourite apps, thanks to our lovely and generous contributors.",
		"home.feature.passionately_subtle.title": "Passionately subtle",
		"home.feature.passionately_subtle.description":
			"With a focus on quality and purpose, our curated colours are built to inspire, not to overwhelm. We're excited for you to share your creations with the world.",
		"home.feature.inclusive_equal_diverse.title": "Inclusive, equal, diverse",
		"home.feature.inclusive_equal_diverse.description":
			"We are constantly striving to provide a safe and encouraging environment for all. You are loved and appreciated.",

		"themes.title": "Themes",
		"themes.description": "Hand-crafted collection of personalisation.",
		"themes.all": "All",
		"themes.ports": "Ports",
		"themes.contributors": "Contributors",
		"themes.search_placeholder": "Search themes...",
		"themes.search_focus_cue": "Press / to focus",

		"colophon.title": "Colophon",
		"colophon.description": "The roots of our garden.",

		"photography.title": "Photography",
		"photography.description":
			"If you don't stop for a while, you might miss a perfect view.",

		"made-with.title": "Made with Rosé Pine",
		"made-with.description": "Highlights from the community.",

		"palette.title": "Palette",
		"palette.description": "Curated colours, designed to inspire.",
		"palette.variants": "Variants",
		"palette.colours": "Colours",

		"create.title": "Create",
		"create.description":
			"Guides, tools, and inspiration for creating beautiful themes.",
		"create.also_available_in": "Also available in:",
		"create.fallback_notice":
			"This guide hasn't been translated into {{language}} yet, so the English version is shown.",

		"submit.title": "Submit a theme",
		"submit.description": "Send in your theme to be added to Rosé Pine.",
		"submit.form.link_label": "Link to repository",
		"submit.form.category_label": "Category",
		"submit.form.primary_action": "Submit",

		"security.title": "Security",
		"security.description": "Stay safe and stay vigilant.",
	},
});
