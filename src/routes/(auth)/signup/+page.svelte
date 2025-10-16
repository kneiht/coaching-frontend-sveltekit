<script lang="ts">
	import AuthCard from '$lib/components/auth/AuthCard.svelte';
	import { goto } from '$app/navigation';
	import { browser } from '$app/environment';

	// Import interface và ServiceFactory
	import type { SignupRequest } from '$lib/domain/user/user.interface';
	import { ServiceFactory } from '$lib/domain/service.factory';

	// Lấy instance của AuthService từ ServiceFactory
	const authService = ServiceFactory.getAuthService();

	const inputs = [
		{
			id: 'name',
			name: 'name',
			label: 'Họ và tên',
			type: 'text',
			required: true,
			placeholder: 'Nhập họ và tên của bạn'
		},
		{
			id: 'email',
			name: 'email',
			label: 'Email',
			type: 'email',
			required: true,
			placeholder: 'Nhập địa chỉ email của bạn',
			autocomlete: 'email'
		},
		{
			id: 'password',
			name: 'password',
			label: 'Mật khẩu',
			type: 'password',
			required: true,
			placeholder: 'Nhập mật khẩu của bạn'
		},
		{
			id: 'confirmPassword',
			name: 'confirmPassword',
			label: 'Xác nhận mật khẩu',
			type: 'password',
			required: true,
			placeholder: 'Nhập lại mật khẩu của bạn'
		}
	];

	let isLoading = $state(false);
	let errorMessage = $state('');

	async function handleSignup(formData: Record<string, string>) {
		isLoading = true;
		errorMessage = '';

		try {
			const display_name = formData.name;
			const email = formData.email;
			const password = formData.password;
			const confirmPassword = formData['confirmPassword'];

			if (password !== confirmPassword) {
				errorMessage = 'Mật khẩu xác nhận không khớp.';
				isLoading = false;
				return;
			}

			// Tạo đối tượng SignupRequest
			const SignupRequest: SignupRequest = {
				display_name,
				email,
				password
			};

			// Sử dụng authService để đăng ký
			const response = await authService.signup(SignupRequest);
			console.log('Đăng ký:', response);
			if (browser) {
				if (response.success) {
					// Đăng ký thành công, chuyển hướng đến trang đăng nhập
					goto('/login');
				} else {
					// Hiển thị thông báo lỗi từ server
					errorMessage = response.message || 'Không thể tạo tài khoản. Vui lòng thử lại.';
				}
			}
		} catch (error) {
			errorMessage = 'Không thể tạo tài khoản. Vui lòng thử lại.';
			console.error('Lỗi đăng ký:', error);
		} finally {
			isLoading = false;
		}
	}
</script>

<svelte:head>
	<title>Đăng ký - EnglishCoaching</title>
</svelte:head>

<AuthCard
	title="Tạo tài khoản mới"
	{inputs}
	{isLoading}
	{errorMessage}
	submitButtonLabels={{ neutral: 'Đăng ký', loading: 'Đang tạo tài khoản ...' }}
	onSubmit={handleSignup}
>
	<div class="mt-6 text-center text-sm">
		<p class="text-gray-600">
			Đã có tài khoản?
			<a href="/login" class="font-medium text-primary-600 hover:text-primary-500"> Đăng nhập </a>
		</p>
	</div>
</AuthCard>
