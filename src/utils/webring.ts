/**
 * @file Webring data.
 * @author Espi Marisa <hi@espi.me>
 * @license Zlib
 */

type WebringEntry = {
	[k: string]: {
		alt: string;
		button: string;
		url?: string;
	};
};

const imageBaseURL = "/images/buttons";

export const webring = {
	_espi: {
		alt: "Espi Marisa",
		url: "https://espi.me",
		button: `${imageBaseURL}/espi.png`,
	},
} satisfies WebringEntry;
