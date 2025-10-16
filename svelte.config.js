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
			'$lib/*': path.resolve('src/lib/*')
		}
	},
	compilerOptions: {
		runes: true
	}
};

export default config;
