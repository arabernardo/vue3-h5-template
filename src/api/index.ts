type RequestData = Record<any, any>

export interface LoginPayload {
	username: string
	password: string
}

export interface LoginResult {
	name: string
	token: string
	productId?: string
}

export const userLogin = (data: RequestData) => {
	const url = `/office/user/login`
	return request({
		url,
		method: 'post',
		data
	})
}

/**
 * Mock login — replace with `userLogin` once the API is ready.
 * Accepts username "demo" and password "123456".
 */
export const mockLogin = ({ username, password }: LoginPayload): Promise<LoginResult> =>
	new Promise((resolve, reject) => {
		setTimeout(() => {
			if (username === 'demo' && password === '123456') {
				resolve({ name: 'Demo User', token: `mock-token-${Date.now()}` })
			} else {
				reject(new Error('Incorrect username or password'))
			}
		}, 800)
	})
