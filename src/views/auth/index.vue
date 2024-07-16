<template>
	<div class="login-container">
		{{ t('Login') }}

		<button @click="commonStore.toggleLanguage">{{ t('Login') }}</button>

		<div class="a">123123</div>
	</div>
</template>

<script lang="ts" setup name="login">
import { useCommonStore } from '@/stores'
const commonStore = useCommonStore()
const { t } = useI18n()

// const router = useRouter()
</script>

<style lang="scss" scoped>
.login-container {
	width: 100%;
	height: 100%;

	.a {
		margin: w(20);
		font-size: w(14);
	}
}
</style>
