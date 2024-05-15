export const footerLinks: Array<{
	sectName: string;
	sectLinks: Array<{ name: string; path: string, extdetails?: string }>;
}> = [
		{
			sectName: 'Our services',
			sectLinks: [
				{
					name: 'Build and operate',
					path: '/services#build',
				},
				{
					name: 'Transaction tracing',
					path: '/services#tracing',
				},
				{
					name: 'Digital transformation',
					path: '/services#digital',
				},
			{
				name: 'Virtual asset services',
				path: '/services#asset',
			}
			],
		},
		{
			sectName: 'Corporate',
			sectLinks: [
				{
					name: 'About',
					path: '/about',
				},
				{
					name: 'Blog',
					path: '/blog',
				},
				{
					name: 'Products',
					path: '/product',
				},
			],
		},
		{
			sectName: 'Our contact',
			sectLinks: [
				{
					name: 'info@macroblocs.com',
					path: 'mailto:info@macroblocs.com',
					extdetails: 'Email'
				},
				//    {
				// 	name: 'hello@macroblocs.com',
				// 	path: '/',
				//      extdetails: 'Alternative email'
				// },
				{
					name: '(+234) 802 8888 064',
					path: 'tel:+2348028888064',
					extdetails: 'Phone number'
				},
				//    {
				// 	name: '(+234) 810 1436 534',
				// 	path: '/',
				//      extdetails: 'Alternative phone number'
				// },
			],
		},
	];
