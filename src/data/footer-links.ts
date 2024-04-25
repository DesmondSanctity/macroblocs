export const footerLinks: Array<{
	sectName: string;
	sectLinks: Array<{ name: string; path: string, extdetails?: string }>;
}> = [
	{
		sectName: 'Our services',
		sectLinks: [
			{
				name: 'Build and operate',
				path: '/',
			},
      {
				name: 'Transaction tracking',
				path: '/',
			},
      {
				name: 'Address clustering',
				path: '/',
			},
      {
				name: 'Risk scoring',
				path: '/',
			},
      {
				name: 'Web 2.0 to web 3.0',
				path: '/',
			},
		],
	},
	{
		sectName: 'Corporate',
		sectLinks: [
			{
				name: 'About',
				path: '/',
			},
      {
				name: 'Blog',
				path: '/',
			},
      {
				name: 'Products',
				path: '/',
			},
		],
	},
	{
		sectName: 'Our contact',
		sectLinks: [
			{
				name: 'info@macroblocs.com',
				path: '/',
        extdetails: 'Email'
			},
   //    {
			// 	name: 'hello@macroblocs.com',
			// 	path: '/',
   //      extdetails: 'Alternative email'
			// },
      {
				name: '(+234) 802 8888 064',
				path: '/',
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
