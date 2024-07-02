import { createRouter, createWebHistory } from 'vue-router'
import MainRoutes from './MainRoutes'
import AuthRoutes from './AuthRoutes'

const DEFAULT_TITLE = import.meta.env.VITE_TITLE || 'Marketing System'

export const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/:pathMatch(.*)*',
			redirect: {
				name: 'NotFound404'
			}
		},
		MainRoutes,
		AuthRoutes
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
	try {
		const publicPages = ['/auth/login']
		const authRequired = !publicPages.includes(to.path)
		const user: any = getItem('user') || {}

		if (to.matched.some((record) => record.meta.requiresAuth)) {
			if (authRequired && !user.token) {
				setItem('returnUrl', to.fullPath)
				next({ name: 'login' })
			} else {
				next()
			}
		} else if (!authRequired && user.token) {
			next({ name: 'dashboard', replace: true })
		} else {
			next()
		}
	} catch (e) {
		console.log('router >> index.ts error', e)
	}
})

export default router
