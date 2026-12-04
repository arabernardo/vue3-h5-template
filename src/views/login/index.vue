<template>
	<div class="login">
		<div class="px-6 pb-8 pt-16 text-center">
			<van-image :src="logo" height="40" fit="contain" />
			<h1 class="mt-6 text-2xl font-bold">{{ t('Welcome back') }}</h1>
			<p class="mt-2 text-sm text-gray-500">{{ t('Sign in to continue') }}</p>
		</div>

		<van-form @submit="onSubmit">
			<van-cell-group inset>
				<van-field
					v-model="form.username"
					name="username"
					:label="t('Username')"
					:placeholder="t('Username')"
					autocomplete="username"
					clearable
					:rules="[{ required: true, message: t('Please enter your username') }]">
					<template #left-icon>
						<icon-tabler-user class="text-4 text-gray-400" />
					</template>
				</van-field>
				<van-field
					v-model="form.password"
					name="password"
					:type="showPassword ? 'text' : 'password'"
					:label="t('Password')"
					:placeholder="t('Password')"
					autocomplete="current-password"
					:rules="[{ required: true, message: t('Please enter your password') }]">
					<template #left-icon>
						<icon-tabler-lock class="text-4 text-gray-400" />
					</template>
					<template #right-icon>
						<component
							:is="showPassword ? IconEyeOff : IconEye"
							class="text-4 text-gray-400"
							@click="showPassword = !showPassword" />
					</template>
				</van-field>
			</van-cell-group>

			<div class="mx-4 mt-6">
				<van-button round block type="primary" native-type="submit" :loading="loading">
					{{ t('Login') }}
				</van-button>
			</div>
		</van-form>

		<van-notice-bar class="mx-4 mt-6 rounded-lg" wrapable :scrollable="false">
			<template #left-icon>
				<icon-tabler-info-circle class="mr-2 text-4" />
			</template>
			{{ t('Demo account') }}: demo / 123456
		</van-notice-bar>
	</div>
</template>

<script lang="ts" setup name="login">
import logo from '@/assets/logo/digiplus-logo.svg?url'
import IconEye from '~icons/tabler/eye'
import IconEyeOff from '~icons/tabler/eye-off'
import { useUserStore } from '@/stores'

const { t } = useI18n()
const userStore = useUserStore()

const form = reactive({ username: '', password: '' })
const showPassword = ref(false)
const loading = ref(false)

const onSubmit = async () => {
	loading.value = true
	try {
		await userStore.login(form)
		showSuccessToast(t('Login successful'))
	} catch (e) {
		showFailToast(e instanceof Error ? e.message : t('Login failed'))
	} finally {
		loading.value = false
	}
}
</script>

<style lang="scss" scoped>
.login {
	height: 100%;
	overflow-y: auto;
	background: var(--van-background);
}
</style>
