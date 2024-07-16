import { createRouter, createWebHistory } from 'vue-router'
import Routes from './Routes.ts'

const DEFAULT_TITLE = import.meta.env.VITE_TITLE || 'Marketing System'

export const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/:pathMatch(.*)*',
			redirect: {
				name: 'layout'
			}
		},
		Routes
	]
})

/**
 *
 * TODO: Setup auto-routing according to the folder structure and match router paths from API
 *
 **/

router.beforeEach(async (to, _from, next) => {
	// set page title
	document.title = to.meta.title ? [to.meta.title, DEFAULT_TITLE].join(' | ') : DEFAULT_TITLE
	// redirect to login page if not logged in and trying to access a restricted page
	next()
})

export default router
