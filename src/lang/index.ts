import { createI18n } from 'vue-i18n'

import enLocale from './en'
import zhLocale from './zh-cn'
export const messages = {
	en: {
		...enLocale
	},
	zhCn: {
		...zhLocale
	}
}

export const i18n = createI18n({
	legacy: false, // set to `true` if you want to use Vue 2 i18n features
	locale: getItem('language') || 'zhCn',
	fallbackLocal: 'en',
	globalInjection: true,
	messages
})

export default i18n
