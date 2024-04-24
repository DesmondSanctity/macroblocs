export const nav: Array<{
	title: string;
	path: string;
	subnav?: Array<{ name: string; path: string }>;
}> = [
	{
		path: '/',
		title: 'HOME',
	},
	{
		path: '/about',
		title: 'ABOUT',
	},
	{
		path: '/blog',
		title: 'BLOG',
	},
	{
		path: '/services',
		title: 'SERVICES',
		// subnav: [
		// 	{ name: 'Service 1', path: '#services' },
		// 	{ name: 'Service 1', path: '#services' },
		// ],
	},
	{
		path: '/product',
		title: 'PRODUCTS',
		subnav: [
			{ name: 'Service 1', path: '#services' },
			{ name: 'Service 1', path: '#services' },
		],
	},
	{
		path: '/contact',
		title: 'CONTACT',
	},
];
