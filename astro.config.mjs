// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	redirects: {
		'/index.json': 'https://apps.omgrod.me/altstore/index.json',
	},
	integrations: [
		starlight({
			title: 'OmgRod AltStore Source',
			tableOfContents: false,
			sidebar: [],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/OmgRod/altstore' }
			],
			pagination: false
		}),
	],
});
