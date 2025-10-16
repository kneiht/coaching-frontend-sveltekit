<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="mt-auto border-t border-gray-200 bg-gray-100 py-6 text-gray-600">
	<div class="container mx-auto px-4 md:px-8">
		<div class="flex flex-col items-center justify-between md:flex-row">
			<div class="mb-4 text-sm md:mb-0">
				&copy; {currentYear} EnglishCoaching. Đã đăng ký bản quyền.
			</div>

			<div class="flex space-x-6">
				<a href="/terms" class="text-sm transition-colors hover:text-primary-500"
					>Điều khoản dịch vụ</a
				>
				<a href="/privacy" class="text-sm transition-colors hover:text-primary-500"
					>Chính sách bảo mật</a
				>
			</div>
		</div>
	</div>
</footer>
