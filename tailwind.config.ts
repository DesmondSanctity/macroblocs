import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';
import svgToDataUri from 'mini-svg-data-uri';
import { default as flattenColorPalette } from 'tailwindcss/lib/util/flattenColorPalette';
import colors from 'tailwindcss/colors';

const config: Config = {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		colors: {
			primary: '#196EEC',
			light: '#fff',
			grey: '#D1D4D7',
			ash: '#ECECEC',
			success: '#3ABF38',
			'light-70': '#F4F4F4',
			subtle: '#BBBFC4',
			subtlest: '#9DA1A9',
		},
		backgroundColor: {
			primary: '#12141d',
			grey: '#1D1F28',
		},
		borderColor: {
			grey: '#9DA1A9',
			subtle: '#3B3F46',
			primary: '#1872EB',
		},
		extend: {},
	},
	plugins: [
		plugin(function ({ addUtilities }) {
			const newUtilities = {
				'.gradient-text': {
					background:
						'linear-gradient(90deg, #1872EB 0%, #09BFE7 100%)',
					'-webkit-background-clip': 'text',
					'background-clip': 'text',
					'-webkit-text-fill-color': 'transparent',
					color: 'transparent',
				},
				'.bg-gradient': {
					background:
						'linear-gradient(to right, #1870ec, #196dec, #08c5e7)',
				},
				'.subtle-stroke-text': {
					WebkitTextStroke: '1px #BBBFC4',
					color: 'transparent',
				},
				'.stroke-text': {
					WebkitTextStroke: '1px #1872EB',
					color: 'transparent',
				},
				'.gray-stroke-text': {
					WebkitTextStroke: '1px #9DA1A9',
					color: 'transparent',
				},
				'.gradient-border': {
					background:
						'linear-gradient(45deg, #131416 100%, #1872EB 100%, #09BFE7 100%, #131416 100%)',
				},
			};
			addUtilities(newUtilities);
		}),
		addVariablesForColors,
		function ({ matchUtilities, theme }: any) {
			matchUtilities(
				{
					'bg-grid': (value: any) => ({
						backgroundImage: `url("${svgToDataUri(
							`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`
						)}")`,
					}),
					'bg-grid-small': (value: any) => ({
						backgroundImage: `url("${svgToDataUri(
							`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="8" height="8" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`
						)}")`,
					}),
					'bg-dot': (value: any) => ({
						backgroundImage: `url("${svgToDataUri(
							`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" fill="none"><circle fill="${value}" id="pattern-circle" cx="10" cy="10" r="1.6257413380501518"></circle></svg>`
						)}")`,
					}),
				},
				{
					values: flattenColorPalette(theme('backgroundColor')),
					type: 'color',
				}
			);
		},
	],
};

function addVariablesForColors({ addBase, theme }: any) {
	let allColors = flattenColorPalette(theme('colors'));
	let newVars = Object.fromEntries(
		Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
	);

	addBase({
		':root': newVars,
	});
}

export default config;
