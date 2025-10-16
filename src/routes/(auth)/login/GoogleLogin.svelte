<!-- src/routes/login/+page.svelte -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { ApiAuthService } from '$services/api-auth.service';
	import type { AuthResponse, GoogleCredentialResponse } from '$domain/user/user.interface';
	import toast from 'svelte-french-toast';

	const authService = new ApiAuthService();
	let isLoading = false;
	let errorMessage = '';

	// Initialize Google Sign-In
	function initializeGoogleSignIn() {
		if (window.google) {
			window.google.accounts.id.initialize({
				client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
				callback: handleGoogleSignIn,
				auto_select: true // Auto-select account if only one is available
			});

			// Render the Google Sign-In button
			window.google.accounts.id.renderButton(document.getElementById('googleSignInButton'), {
				theme: 'outline',
				size: 'large',
				text: 'signin_with',
				shape: 'rectangular'
			});

			// Prompt user to select an account (optional)
			window.google.accounts.id.prompt();
		}
	}

	// Handle Google Sign-In response
	async function handleGoogleSignIn(response: GoogleCredentialResponse) {
		isLoading = true;
		errorMessage = '';

		try {
			const authResponse: AuthResponse = await authService.googleLogin({
				credential: response.credential
			});

			if (authResponse.success) {
				toast.success('Đăng nhập bằng Google thành công!');
				await goto('/dashboard'); // Redirect to dashboard
			} else {
				// Handle specific error codes
				switch (authResponse.errorCode) {
					case 'INVALID_GOOGLE_TOKEN':
						errorMessage = 'Token Google không hợp lệ. Vui lòng thử lại.';
						break;
					case 'SERVER_ERROR':
						errorMessage = 'Lỗi máy chủ. Vui lòng thử lại sau.';
						break;
					case 'NETWORK_ERROR':
						errorMessage = 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng.';
						break;
					default:
						errorMessage = authResponse.message || 'Đăng nhập bằng Google thất bại.';
				}
				toast.error(errorMessage);
			}
		} catch (error) {
			console.error('Lỗi không mong đợi:', error);
			errorMessage = 'Đã xảy ra lỗi không mong đợi. Vui lòng thử lại sau.';
			toast.error(errorMessage);
		} finally {
			isLoading = false;
		}
	}

	// Load Google script and initialize on mount
	onMount(() => {
		const script = document.createElement('script');
		script.src = 'https://accounts.google.com/gsi/client';
		script.async = true;
		script.defer = true;
		script.onload = initializeGoogleSignIn;
		document.head.appendChild(script);

		return () => {
			// Cleanup if needed
			document.head.removeChild(script);
		};
	});
</script>

<div>
	<h2>Đăng nhập</h2>
	<!-- Google Sign-In Button -->
	<div id="googleSignInButton" class="google-button"></div>

	{#if errorMessage}
		<p style="color: red;">{errorMessage}</p>
	{/if}
	{#if isLoading}
		<p>Đang xử lý...</p>
	{/if}
</div>

<style>
	.google-button {
		margin: 20px 0;
	}
</style>
