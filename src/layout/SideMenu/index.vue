<template>
	<el-menu
		:default-active="defaultActive"
		:router="true"
		mode="vertical"
		class="side-menu"
		:collapse="commonStore.isCollapse">
		<div class="menu-header">
			<img class="menu-logo" src="@/assets/icon.png" alt="Digiplus Logo" />
			<h5 class="title">DigiPlus</h5>
			<span class="app-name">{{ APP_TITLE }}</span>
		</div>

		<el-scrollbar wrap-class="scrollbar-wrapper">
			<template v-for="route in filteredRoutes">
				<div v-if="route.meta?.isHeader" class="group-menu">
					<span class="menu-group-title">{{ $t(route.meta.title as string) }}</span>
					<menu-item
						v-for="childRoute in route.children"
						:index="route.name"
						:route="childRoute" />
				</div>
				<!-- If route has children, render el-sub-menu -->
				<menu-item
					v-else-if="route.children && route.children.length"
					v-for="childRoute in route.children"
					:index="childRoute.name"
					:route="childRoute" />

				<!-- If no children, render regular menu item -->
				<el-menu-item v-else :index="route.name" @click="navigateTo(route)">
					<el-icon size="20"><component :is="route.meta?.icon" /></el-icon>
					<template #title v-if="route.meta?.title">
						{{ $t(route.meta.title) }}
					</template>
				</el-menu-item>
			</template>
		</el-scrollbar>
	</el-menu>
</template>

<script lang="ts" setup name="SideMenu">
import { useCommonStore } from '@/stores'
import MenuItem from './MenuItem.vue'
import { AppRouteRecordRaw } from '@/router/MainRoutes'
import { RouteRecordRaw } from 'vue-router'

const APP_TITLE = import.meta.env.VITE_APP_TITLE
const commonStore = useCommonStore()
const router = useRouter()
const routes = router.options.routes.filter((route) => route.name == 'main') as AppRouteRecordRaw[]

const defaultActive = computed(() => {
	const currentRoute = router.currentRoute.value
	return currentRoute.name as string
})

const filteredRoutes = computed(() => filterRoutes(routes))

const filterRoutes = (routes: AppRouteRecordRaw[]) => {
	let filteredRoutes: AppRouteRecordRaw[] = []

	routes.forEach((route) => {
		if (!route.meta || !route.hidden) {
			if (route.children) {
				route = {
					...route,
					children: filterRoutes(route.children)
				}
			}
			filteredRoutes.push(route)
		} else if (route.children) {
			// Promote visible children to top level if parent is hidden
			filteredRoutes.push(
				...filterRoutes(route.children.filter((child) => !child.meta || !child.hidden))
			)
		}
	})

	return filteredRoutes
}

const navigateTo = (route: RouteRecordRaw | AppRouteRecordRaw) => {
	console.log(route)
	router.push({ name: route.name })
}
</script>

<style lang="scss">
.side-menu.el-menu {
	.menu-header {
		min-height: 100px;
		height: 150px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-top: 20px;
		padding-bottom: 20px;
		flex-direction: column;

		.menu-logo {
			height: 80px;
		}

		.title {
			font-size: 1.3rem;
			font-weight: 900;
			margin-top: 10px;
			margin-bottom: 0;
			text-wrap: nowrap;
		}

		.app-name {
			font-size: 0.9rem;
			font-weight: 500;
			margin-top: 0;
			text-wrap: nowrap;
		}
	}

	.menu-items {
		flex: 1;
	}

	&.el-menu--collapse {
		.title,
		span {
			display: none;
		}
		.menu-logo {
			height: 40px;
		}

		.group-menu {
			.el-sub-menu > .el-sub-menu__title > span {
				height: 0;
				width: 0;
				overflow: hidden;
				visibility: hidden;
				display: inline-block;
			}

			.el-sub-menu > .el-sub-menu__title .el-sub-menu__icon-arrow {
				display: none;
			}
		}
	}

	.el-scrollbar {
		height: calc(100% - 190px);
	}

	&:not(.el-menu--collapse) {
		.el-menu-item {
			width: 230px;
		}

		min-height: 400px;
		.group-menu {
			.menu-group-title {
				visibility: visible;
			}
		}
	}

	.el-menu-item,
	.el-sub-menu__title {
		&.is-active {
			.el-icon svg {
				color: var(--el-menu-active-color);
			}
		}

		.el-icon {
			svg {
				color: var(--el-menu-text-color);
			}
		}
	}

	.group-menu {
		.menu-group-title {
			visibility: hidden;
			display: block;
			padding: 12px 16px;
			margin-top: 16px;
			font-size: 0.7rem;
			font-weight: 500;
			text-transform: uppercase;
			text-wrap: nowrap;
			color: var(--el-menu-text-color);
			opacity: 0.7;
		}
	}

	:global(.el-menu-item),
	:global(.el-sub-menu .el-sub-menu__title) {
		hyphens: auto;
		overflow-wrap: normal;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		word-break: normal;
		word-wrap: break-word;
		font-size: 0.875rem;
		font-weight: 400;
		letter-spacing: 0.009375em;
		line-height: 1.5rem;
		text-transform: none;
		font-size: 0.875rem;

		&.is-active {
			.el-icon svg {
				color: var(--el-menu-active-color);
			}
		}

		.el-icon {
			svg {
				color: var(--el-text-color-regular);
			}
		}
	}
}
</style>
