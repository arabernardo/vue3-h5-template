import { RouteMeta, RouteRecordRaw } from 'vue-router'
import type { FunctionalComponent } from 'vue'

import Home from '~icons/tabler/Home'

import sampleModule from './modules/sample-module'

export interface CustomRouteMeta extends RouteMeta {
	title?: string
	requiresAuth?: boolean
	isHeader?: boolean
	icon?: FunctionalComponent
	// You can add more meta properties here based on your needs
}

export interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'children' | 'name'> {
	meta?: CustomRouteMeta
	name: string
	children?: AppRouteRecordRaw[]
	hidden?: boolean
}

export const routes = {
	path: '/',
	name: 'main',
	meta: {
		requiresAuth: true
	},
	redirect: {
		name: 'dashboard'
	},
	component: () => import('@/layout/MainLayout.vue'),
	children: [
		{
			name: 'dashboard',
			path: '/dashboard',
			component: () => import('@/views/Dashboard.vue'),
			meta: {
				title: 'Dashboard',
				icon: Home
			}
		},

		sampleModule

		/**
		 * Add module routes here
		 */
	]
}

export default routes
