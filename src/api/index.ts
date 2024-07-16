type RequestData = Record<any, any>

export const userLogin = (data: RequestData) => {
	const url = `/office/user/login`
	return request({
		url,
		method: 'post',
		data
	})
}
