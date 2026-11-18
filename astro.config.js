/**
 * @file Astro configuration file.
 * @author Espi Marisa <hi@espi.me>
 * @license Zlib
 */

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	site: "https://espi.me",
	output: "static",
	trailingSlash: "never",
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
	integrations: [mdx(), sitemap()],
});
