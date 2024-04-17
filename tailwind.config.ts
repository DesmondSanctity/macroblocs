import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';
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
	],
};

export default config;
