import { useToggle } from '@vueuse/core'

export const useCommonStore = defineStore('common', {
	state: () => ({
		theme: useToggle(false),
		language: getItem('language') || 'zhCn',
		messageConfig: {
			max: 3
		},
		isCollapse: false,
		isFullScreen: false,
		isMenu: true,
		isSearch: false,
		isRefresh: true,
		isMacOs: false
		// isLock:
	}),
	actions: {
		toggleLanguage() {
			this.language = this.language === 'zhCn' ? 'en' : 'zhCn'
			setItem('language', this.language)
		},
		toggleMenu() {
			this.isCollapse = !this.isCollapse
		}
	}
})
