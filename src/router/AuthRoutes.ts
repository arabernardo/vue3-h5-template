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
			component: () => import('@/views/auth/index.vue')
		}
	]
}

export default AuthRoutes
