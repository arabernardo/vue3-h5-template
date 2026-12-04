import router from '@/router'
import { mockLogin, type LoginPayload, type LoginResult } from '@/api'

export const useUserStore = defineStore('user', {
	state: () => ({
		user: getItem('user') as LoginResult | null,
		returnUrl: null as string | null
	}),
	getters: {
		isLoggedIn: (state) => !!state.user?.token
	},
	actions: {
		/** Throws on failure so the login page can show the error. */
		async login(payload: LoginPayload) {
			// TODO: swap for the real API: const user = await userLogin(payload)
			const user = await mockLogin(payload)

			this.user = user
			setItem('user', user)

			const target = this.returnUrl || '/home'
			this.returnUrl = null
			await router.replace(target)
		},
		logout() {
			this.user = null
			deleteItem('user')
			router.replace({ name: 'login' })
		}
	}
})
