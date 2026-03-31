import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
	site: "https://docs.glib.dev",
	integrations: [
		starlight({
			title: "glib",
			logo: {
				src: "./src/assets/glib-logo.png",
				alt: "glib",
				replacesTitle: true,
			},
			social: [
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/cloudboy-jh/glib",
				},
			],
			editLink: {
				baseUrl: "https://github.com/cloudboy-jh/glib/edit/main/glib-docs/",
			},
			customCss: ["./src/styles/custom.css"],
			components: {
				Hero: "./src/components/HeroHome.astro",
			},
			sidebar: [
				{
					label: "Start Here",
					items: [
						{ slug: "start/what-is-glib" },
						{ slug: "start/install" },
						{ slug: "start/quickstart" },
					],
				},
				{
					label: "Modes",
					items: [
						{ slug: "modes/projects" },
						{ slug: "modes/diff" },
						{ slug: "modes/git" },
						{ slug: "modes/pi" },
					],
				},
				{
					label: "Guides",
					items: [
						{ slug: "guides/auth" },
						{ slug: "guides/workspaces" },
						{ slug: "guides/keybinds" },
						{ slug: "guides/slash-commands" },
						{ slug: "guides/command-palette" },
						{ slug: "guides/themes" },
					],
				},
				{
					label: "Architecture",
					items: [
						{ slug: "architecture/overview" },
						{ slug: "architecture/packages" },
						{ slug: "architecture/pi-rpc" },
						{ slug: "architecture/bento-diffs" },
					],
				},
				{
					label: "Reference",
					items: [
						{ slug: "reference/env-vars" },
						{ slug: "reference/config" },
						{ slug: "reference/pi-protocol" },
					],
				},
				{
					label: "Project",
					items: [
						{ slug: "project/roadmap" },
						{ slug: "project/changelog" },
						{ slug: "project/contributing" },
					],
				},
			],
		}),
	],
});
