<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import AuthCard from '$lib/components/auth/AuthCard.svelte';
	import { goto } from '$app/navigation';

	// Import interface và ServiceFactor

	import type { LoginRequest } from '$lib/domain/user/user.interface';
	import { ServiceFactory } from '$lib/domain/service.factory';

	// Lấy instance của AuthService từ ServiceFactory
	const authService = ServiceFactory.getAuthService();

	const inputs = [
		{
			id: 'email',
			name: 'email',
			label: 'Email',
			type: 'email',
			required: true,
			placeholder: 'Nhập địa chỉ email của bạn',
			autocomplete: 'email'
		},
		{
			id: 'password',
			name: 'password',
			label: 'Mật khẩu',
			type: 'password',
			required: true,
			placeholder: 'Nhập mật khẩu của bạn',
			autocomplete: 'current-password'
		},
		{
			id: 'remember-me',
			name: 'remember-me',
			label: 'Ghi nhớ đăng nhập',
			type: 'checkbox',
			required: false
		}
	];

	let isLoading = $state(false);
	let errorMessage = $state('');

	async function handleLogin(formData: Record<string, string>) {
		isLoading = true;
		errorMessage = '';

		try {
			const email = formData.email;
			const password = formData.password;
			const rememberMe = formData['remember-me'] === 'on';

			// Tạo đối tượng LoginData
			const loginData: LoginRequest = {
				email,
				password,
				rememberMe
			};

			// Sử dụng authService để đăng nhập
			const response = await authService.login(loginData);

			if (browser) {
				if (response.success) {
					// Chuyển hướng đến trang chính
					goto('/');
				} else {
					// Đăng nhập thất bại
					errorMessage = response.message || 'Đăng nhập thất bại. Vui lòng thử lại.';
				}
			}
		} catch (error) {
			console.error('Lỗi khi đăng nhập:', error);
			errorMessage = 'Đã xảy ra lỗi khi kết nối đến máy chủ. Vui lòng thử lại sau.';
		} finally {
			isLoading = false;
		}
	}

	function loadGoogleScript() {
		const script = document.createElement('script');
		script.src = 'https://accounts.google.com/gsi/client';
		script.async = true;
		script.defer = true;
		document.head.appendChild(script);
	}

	onMount(() => {
		loadGoogleScript();
	});
</script>

<svelte:head>
	<title>Đăng nhập - EnglishCoaching</title>
</svelte:head>

<AuthCard
	title="Đăng nhập"
	{inputs}
	{isLoading}
	{errorMessage}
	submitButtonLabels={{ neutral: 'Đăng nhập', loading: 'Đang xử lý ...' }}
	onSubmit={handleLogin}
>
	<div class="mt-6 text-center text-sm">
		<p class="text-gray-600">
			Chưa có tài khoản?
			<a href="/signup" class="font-medium text-primary-600 hover:text-primary-500">
				Đăng ký ngay
			</a>
		</p>
	</div>
</AuthCard>
