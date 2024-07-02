const AuthRoutes = {
	path: '/',
	name: 'auth',
	component: () => import('@/layout/AuthLayout.vue'),
	meta: {
		requiresAuth: false
	},
	redirect: {
		name: 'login'
	},
	children: [
		{
			name: 'login',
			path: '/auth/login',
			component: () => import('@/views/auth/Login.vue')
		},
		{
			path: '/404',
			name: 'NotFound404',
			component: () => import('@/components/ErrorPage/NotFound404.vue')
		}
	]
}

export default AuthRoutes
