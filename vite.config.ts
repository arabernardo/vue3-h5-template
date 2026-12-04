import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'

import UnoCSS from 'unocss/vite'
import svgLoader from 'vite-svg-loader'

/**
 * Documentation: https://github.com/chenxch/unplugin-vue-setup-extend-plus
 * Enable support for component options such as name, inheritAttrs in the <script setup> script
 * eg.) <script setup name="componentName" inheritAttrs="false">
 **/
import vueSetupExtend from 'unplugin-vue-setup-extend-plus/vite'

const autoImportPlugin = AutoImport({
	imports: [
		'vue',
		'vue-router',
		'pinia',
		{
			'@/utils/storage': ['getItem', 'setItem', 'deleteItem', 'STORAGE_TYPES'],
			'@/utils/request': ['request'],
			'@/stores': ['useCommonStore'],
			'@/lang': ['i18n'],
			'vue-i18n': ['useI18n']
		}
	],
	resolvers: [VantResolver()],
	dts: './types/auto-imports.d.ts',
	eslintrc: {
		filepath: './eslintrc/.eslintrc-auto-import.json',
		enabled: true
	},
	dirs: ['./src/composables/**']
})

autoImportPlugin.buildStart()

export default defineConfig(({ mode }) => {
	process.env = { ...process.env, ...loadEnv(mode, process.cwd()) }

	return {
		build: {
			chunkSizeWarningLimit: 1000,
			commonjsOptions: {
				transformMixedEsModules: true,
				include: [/node_modules/]
			},
			target: 'ES2020',
			rollupOptions: {
				output: {
					chunkFileNames: 'js/[name]-[hash].js',
					entryFileNames: 'js/[name]-[hash].js',
					assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
				}
			}
		},
		plugins: [
			vue(),
			UnoCSS(),
			autoImportPlugin,
			svgLoader({
				defaultImport: 'url'
			}),
			Components({
				extensions: ['vue', 'md'],
				// allow auto import and register components used in markdown
				include: [/\.vue$/, /\.vue\?vue/, /\.md$/, /\.ts$/],
				deep: true,
				resolvers: [
					VantResolver(),
					IconsResolver({
						prefix: 'icon',
						enabledCollections: ['ep', 'tabler', 'material-symbols']
					})
				],
				dts: './types/components.d.ts'
			}),
			Icons({ compiler: 'vue3', autoInstall: false }),
			vueSetupExtend({})
		],
		server: {
			port: (process.env.VITE_PORT as unknown as number) || 8087,
			proxy: process.env.VITE_PROXY_PATH
				? {
						[process.env.VITE_PROXY_PATH as string]: {
							target: process.env.VITE_BASE_URL || '',
							changeOrigin: true,
							rewrite: (path) => path.replace('^' + process.env.VITE_PROXY_PATH, '')
						}
					}
				: {}
		},
		preview: {
			port: 8088
		},
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url)),
				'~': fileURLToPath(new URL('./types', import.meta.url))
			}
		},
		optimizeDeps: {
			entries: ['./src/**/*.vue']
		},
		css: {
			preprocessorOptions: {
				scss: { additionalData: '@import "@/styles/mixin.scss";' }
			}
		}
	}
})
