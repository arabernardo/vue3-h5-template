import { useUserStore } from '@/stores'
import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import NProgress from 'nprogress'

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

request.interceptors.request.use(
	(request: InternalAxiosRequestConfig) => {
		NProgress.start()
		const token: string | null = getItem('access_token')

		const {
			headers: { isToken }
		} = request

		if (token && isToken !== false) {
			request.headers['Authorization'] = 'Bearer ' + token
		}

		const userStore = useUserStore()
		request.data['productId'] = userStore.user.productId

		return request
	},
	(error: AxiosError) => {
		return Promise.reject(error)
	}
)

request.interceptors.response.use(
	(response) => response.data,
	(error) => {
		console.log(error)

		const {
			response: {
				data: { message }
			}
		} = error

		return Promise.reject(message || 'Something went wrong. Please try again')
	}
)

export { request }
