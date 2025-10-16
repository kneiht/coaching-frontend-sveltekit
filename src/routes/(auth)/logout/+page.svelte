<script lang="ts">
	import { goto } from '$app/navigation';
	import { ServiceFactory } from '$lib/domain/service.factory';
	import { resetUser } from '$lib/stores/user.store';
	// Lấy instance của AuthService từ ServiceFactory
	const authService = ServiceFactory.getAuthService();

	authService
		.logout()
		.then((response) => {
			// Xử lý phản hồi từ server
			// Giả sử response có thuộc tính success để kiểm tra trạng thái
			if (response.success) {
				resetUser();
				goto('/');
			} else {
				console.error('Logout failed:', response.message);
			}
		})
		.catch((error) => {
			console.error('Error during logout:', error);
		});
</script>
