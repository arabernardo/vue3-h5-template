// import { useToggle } from '@vueuse/core'

export const useCommonStore = defineStore('common', {
	state: () => ({
		// theme: useToggle(false),
		language: getItem('language') || 'zhCn',
		messageConfig: {
			max: 3
		}
	}),
	actions: {
		toggleLanguage() {
			this.language = this.language === 'zhCn' ? 'en' : 'zhCn'
			setItem('language', this.language)
		}
	}
})
