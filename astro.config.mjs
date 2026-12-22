import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import preact from '@astrojs/preact'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import Icons from 'unplugin-icons/vite'
import { remarkImagesPlugin } from './src/remark-images-plugin.ts'
import sectionize from '@hbsnow/rehype-sectionize'
import { unified } from '@astrojs/markdown-remark';

const ignoredDirs = ["**/.astro/**", "**/dist/**", "**/public/**", "**/media/**", "**/dist_media/**", "**/node_modules/**", "**/audio/**", "**/scripts/**", "**/docker/**"]

// https://astro.build/config
export default defineConfig({
	output: 'static',
	integrations: [mdx(), preact({ compat: true })],
	markdown: {
		processor: unified({
			rehypePlugins: [
				sectionize,
			],
			remarkPlugins: [
				remarkImagesPlugin
			]
		}),
	},
	site: 'https://dunedinsound.com',
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'tap'
	},
	build: {
		rollupOptions: {
			external: ignoredDirs
		}
	},
	vite: {
		plugins: [
			vanillaExtractPlugin(),
			Icons({
				compiler: 'jsx',
				jsx: 'react'
			})
		],
		server: {
			watch: {
				ignored: ignoredDirs
			}
		}
	},
	experimental: {
		collectionStorageDrivers: true,
	},
})
