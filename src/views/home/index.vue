<template>
	<div class="home">
		<van-nav-bar title="Home">
			<template #left>
				<van-image :src="logo" alt="Logo" height="24" fit="contain" />
			</template>
			<template #right>
				<van-image
					:src="avatar"
					round
					width="32"
					height="32"
					fit="cover"
					@click="showUserMenu = true" />
			</template>
		</van-nav-bar>

		<van-action-sheet
			v-model:show="showUserMenu"
			:description="userStore.user?.name"
			:actions="[{ name: t('Logout'), color: 'var(--van-danger-color)' }]"
			:cancel-text="t('Cancel')"
			close-on-click-action
			@select="onLogout" />

		<!-- Greeting -->
		<div class="px-4 pb-2 pt-5">
			<p class="text-sm text-gray-500">{{ today }}</p>
			<h1 class="mt-1 text-2xl font-bold">{{ greeting }}, {{ userStore.user?.name }} 👋</h1>
		</div>

		<!-- Banner -->
		<van-swipe class="banner mx-4 my-3" :autoplay="4000" indicator-color="white">
			<van-swipe-item v-for="slide in banners" :key="slide.title">
				<div class="banner-item" :style="{ background: slide.bg }">
					<h2 class="text-lg font-semibold">{{ slide.title }}</h2>
					<p class="mt-1 text-sm opacity-90">{{ slide.text }}</p>
				</div>
			</van-swipe-item>
		</van-swipe>

		<!-- Quick actions -->
		<van-cell-group inset title="Quick actions">
			<van-grid :column-num="4" :border="false" clickable>
				<van-grid-item
					v-for="item in actions"
					:key="item.label"
					:text="item.label"
					:badge="item.badge"
					@click="onAction(item.label)">
					<template #icon>
						<component :is="item.icon" class="text-7 text-indigo-500" />
					</template>
				</van-grid-item>
			</van-grid>
		</van-cell-group>

		<!-- Notices -->
		<van-cell-group inset title="Updates" class="mt-3">
			<van-cell
				v-for="notice in notices"
				:key="notice.title"
				:title="notice.title"
				:label="notice.label"
				is-link
				@click="onAction(notice.title)">
				<template #icon>
					<icon-ep-bell class="mr-2 mt-1 text-4 text-gray-500" />
				</template>
			</van-cell>
		</van-cell-group>

		<van-tabbar v-model="activeTab" placeholder>
			<van-tabbar-item v-for="(tab, i) in tabs" :key="tab.label" :badge="tab.badge">
				<template #icon>
					<component :is="activeTab === i ? tab.activeIcon : tab.icon" class="text-6" />
				</template>
				{{ tab.label }}
			</van-tabbar-item>
		</van-tabbar>
	</div>
</template>

<script lang="ts" setup name="home">
import { useUserStore } from '@/stores'
import logo from '@/assets/logo/digiplus-logo.svg?url'
import avatar from '@/assets/logo/default-avatar.gif'
import IconApps from '~icons/tabler/apps'
import IconCart from '~icons/tabler/shopping-cart'
import IconChat from '~icons/tabler/message-circle'
import IconCalendar from '~icons/tabler/calendar'
import IconInvoice from '~icons/tabler/file-invoice'
import IconMail from '~icons/tabler/mail'
import IconMobile from '~icons/tabler/device-mobile'
import IconHelp from '~icons/tabler/lifebuoy'
import IconHome from '~icons/material-symbols/home-outline-rounded'
import IconHomeActive from '~icons/material-symbols/home-rounded'
import IconServices from '~icons/material-symbols/grid-view-outline-rounded'
import IconServicesActive from '~icons/material-symbols/grid-view-rounded'
import IconMessages from '~icons/material-symbols/chat-outline-rounded'
import IconMessagesActive from '~icons/material-symbols/chat-rounded'
import IconMe from '~icons/material-symbols/person-outline-rounded'
import IconMeActive from '~icons/material-symbols/person-rounded'

const { t } = useI18n()
const userStore = useUserStore()
const showUserMenu = ref(false)

const onLogout = () => {
	showConfirmDialog({ message: t('Are you sure you want to log out?') })
		.then(() => userStore.logout())
		.catch(() => {}) // cancelled
}

const activeTab = ref(0)

const tabs = [
	{ label: 'Home', icon: IconHome, activeIcon: IconHomeActive },
	{ label: 'Services', icon: IconServices, activeIcon: IconServicesActive },
	{ label: 'Messages', icon: IconMessages, activeIcon: IconMessagesActive, badge: '2' },
	{ label: 'Me', icon: IconMe, activeIcon: IconMeActive }
]

const banners = [
	{
		title: 'Welcome',
		text: 'Everything you need, in one place.',
		bg: 'linear-gradient(135deg, #6366f1, #3b82f6)'
	},
	{
		title: "What's new",
		text: 'Check out the latest features.',
		bg: 'linear-gradient(135deg, #f59e0b, #ef4444)'
	}
]

const actions = [
	{ label: 'Apps', icon: IconApps },
	{ label: 'Orders', icon: IconCart },
	{ label: 'Chat', icon: IconChat, badge: '3' },
	{ label: 'Calendar', icon: IconCalendar },
	{ label: 'Invoices', icon: IconInvoice },
	{ label: 'Messages', icon: IconMail },
	{ label: 'Mobile', icon: IconMobile },
	{ label: 'Help', icon: IconHelp }
]

const notices = [
	{ title: 'System maintenance', label: 'Scheduled for this weekend' },
	{ title: 'New invoice available', label: 'Tap to view details' }
]

const onAction = (name: string) => showToast(`${name} coming soon`)

const hour = new Date().getHours()
const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
const today = new Date().toLocaleDateString(undefined, {
	weekday: 'long',
	month: 'long',
	day: 'numeric'
})
</script>

<style lang="scss" scoped>
.home {
	height: 100%;
	overflow-y: auto;
	background: var(--van-background);
}

.banner {
	border-radius: 16px;
	overflow: hidden;
}

.banner-item {
	padding: 24px 20px 32px;
	color: #fff;
}
</style>
