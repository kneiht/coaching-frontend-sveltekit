import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import path from 'path';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html'
		}),
		prerender: {
			handleMissingId: ({ id }) => {
				if (['ok-to-be-missing IDs'].includes(id)) return;
				// throw \`Missing ID: \${id}\`
				return 'ok-to-be-missing IDs';
			}
		},
		alias: {
			'$components/*': path.resolve('src/components/*'),
			'$stores/*': path.resolve('src/stores/*'),
			'$utils/*': path.resolve('src/utils/*'),
			'$domain/*': path.resolve('src/domain/*'),
			'$types/*': path.resolve('src/types/*'),
			'$assets/*': path.resolve('src/assets/*')
		}
	},
	compilerOptions: {
		runes: true
	}
};

export default config;
