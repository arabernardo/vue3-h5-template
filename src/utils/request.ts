import { useUserStore } from '@/stores'
import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

const request: AxiosInstance = axios.create({
	/**
	 * DO NOT edit this configuration unless necessary
	 * To override this configuration, use the relevant .env files and restart your local server
	 */
	baseURL: import.meta.env.VITE_PROXY_PATH,
	timeout: 30000
})

NProgress.configure({
	showSpinner: false
})

const DEFAULT_ERROR = 'Something went wrong. Please try again'

request.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		NProgress.start()

		const user = useUserStore().user

		// The token is saved on the user object at login (see userStore)
		if (user?.token && config.headers.isToken !== false) {
			config.headers.Authorization = `Bearer ${user.token}`
		}

		// Attach productId to request bodies only (GET requests have no body)
		if (user?.productId && config.data && typeof config.data === 'object') {
			config.data.productId = user.productId
		}

		return config
	},
	(error: AxiosError) => {
		NProgress.done()
		return Promise.reject(error)
	}
)

request.interceptors.response.use(
	(response) => {
		NProgress.done()
		return response.data
	},
	(error: AxiosError<{ message?: string }>) => {
		NProgress.done()
		console.error(error)

		// error.response is undefined for network errors and timeouts
		return Promise.reject(error.response?.data?.message || error.message || DEFAULT_ERROR)
	}
)

export { request }
