/**
 * @file Astro configuration file.
 * @author Espi Marisa <hi@espi.me>
 * @license Zlib
 */

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import aiRobotsTxt from "astro-ai-robots-txt";
import { defineConfig, fontProviders } from "astro/config";
import cname from "@sidetrails/astro-cname";
import favicons from "astro-favicons";

export default defineConfig({
	site: "https://espi.me",
	output: "static",
	trailingSlash: "ignore",
	compressHTML: process.env.NODE_ENV === "production",
	build: {
		format: "directory",
		inlineStylesheets: "auto",
	},
	devToolbar: {
		enabled: false,
	},
	fonts: [
		{
			cssVariable: "--font-atkinson-hyperlegible-next",
			name: "Atkinson Hyperlegible Next",
			provider: fontProviders.fontsource(),
			styles: ["normal", "italic"],
			weights: [400, 500, 600, 700],
		},
	],

	integrations: [
		mdx(),
		sitemap(),
		aiRobotsTxt(),
		cname(),
		favicons({
			name: "Espi Marisa",
			short_name: "Espi Marisa",
			themes: ["#dce0e8", "#11111b"],
		}),
	],
});
