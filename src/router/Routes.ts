import { RouteMeta, RouteRecordRaw } from 'vue-router'
import type { FunctionalComponent } from 'vue'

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
		title: 'Main',
		requiresAuth: false
	},
	redirect: {
		name: 'auth'
	},
	component: () => import('@/App.vue'),
	children: [
		{
			name: 'auth',
			path: '/auth',
			component: () => import('@/views/auth/index.vue'),
			meta: {
				title: 'Login',
				requiresAuth: false
			}
		},
		{
			name: 'home',
			path: '/home',
			component: () => import('@/views/home/index.vue'),
			meta: {
				title: 'Home',
				requiresAuth: true
			}
		}
		/**
		 * Add module routes here
		 */
	]
}

export default routes
