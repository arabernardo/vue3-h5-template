import { createRouter, createWebHistory } from 'vue-router'
import Routes from './Routes.ts'
import { useUserStore } from '@/stores'

const DEFAULT_TITLE = import.meta.env.VITE_TITLE || 'Marketing System'

export const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/:pathMatch(.*)*',
			redirect: {
				name: 'home'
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

router.beforeEach((to) => {
	// set page title
	document.title = to.meta.title ? [to.meta.title, DEFAULT_TITLE].join(' | ') : DEFAULT_TITLE

	const userStore = useUserStore()

	// redirect to login page if not logged in and trying to access a restricted page
	if (to.meta.requiresAuth && !userStore.isLoggedIn) {
		userStore.returnUrl = to.fullPath
		return { name: 'login' }
	}

	// logged-in users don't need the login page
	if (to.name === 'login' && userStore.isLoggedIn) {
		return { name: 'home' }
	}
})

export default router
