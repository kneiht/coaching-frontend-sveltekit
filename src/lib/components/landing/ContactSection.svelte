<script lang="ts">
	let name = $state('');
	let email = $state('');
	let phone = $state('');
	let message = $state('');
	// Removed: let language = $state("");
	let formSubmitted = $state(false);

	// Using derived state
	// Removed language check from validation
	let isFormValid = $derived(name.trim() !== '' && email.trim() !== '' && message.trim() !== '');

	// Removed: let formattedPhone = $derived(...)

	function handleSubmit() {
		if (!isFormValid) return;
		// Add actual form submission logic here (e.g., API call)
		console.log('Form submitted:', { name, email, phone, message });
		formSubmitted = true;
	}

	// Changed: Updated locations to Vietnamese context
	let locations = [
		{
			name: 'Văn phòng TP. Hồ Chí Minh',
			address: 'Lầu 3, Tòa nhà XYZ, 456 Nguyễn Thị Minh Khai, Quận 3, TP. HCM',
			phone: '028 9876 5432', // Vietnamese phone format
			email: 'hotro.hcm@EnglishCoaching.vn',
			hours: 'Thứ Hai - Thứ Sáu: 8:30 - 17:30'
		}
	];
</script>

<section id="contact" class="section bg-gray-50">
	<div class="container mx-auto px-4 md:px-8">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="reveal mb-6 text-primary-500">Liên hệ với chúng tôi</h2>
			<p class="reveal text-lg text-gray-600">
				Bạn có câu hỏi hoặc cần hỗ trợ? Đội ngũ EnglishCoaching luôn sẵn sàng giúp đỡ bạn.
			</p>
		</div>

		<div class="grid gap-12 md:grid-cols-2">
			<!-- Contact form -->
			<div class="reveal rounded-xl bg-white p-8 shadow-md">
				{#if !formSubmitted}
					<h3 class="mb-6 text-2xl font-semibold text-gray-800">Gửi tin nhắn cho chúng tôi</h3>

					<form onsubmit={handleSubmit} class="space-y-6">
						<div>
							<label for="name" class="mb-1 block text-sm font-medium text-gray-700"
								>Họ và Tên</label
							>
							<input
								type="text"
								id="name"
								bind:value={name}
								required
								class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
								placeholder="Nguyễn Văn A"
							/>
						</div>

						<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
							<div>
								<label for="email" class="mb-1 block text-sm font-medium text-gray-700"
									>Địa chỉ Email</label
								>
								<input
									type="email"
									id="email"
									bind:value={email}
									required
									class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
									placeholder="email@example.com"
								/>
							</div>

							<div>
								<label for="phone" class="mb-1 block text-sm font-medium text-gray-700"
									>Số điện thoại (Tùy chọn)</label
								>
								<input
									type="tel"
									id="phone"
									bind:value={phone}
									class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
									placeholder="09xxxxxxxx"
								/>
							</div>
						</div>

						<div>
							<label for="message" class="mb-1 block text-sm font-medium text-gray-700"
								>Nội dung tin nhắn</label
							>
							<textarea
								id="message"
								bind:value={message}
								rows="4"
								required
								class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
								placeholder="Bạn cần chúng tôi hỗ trợ điều gì?"
							></textarea>
						</div>

						<div>
							<button type="submit" class="btn w-full btn-primary" disabled={!isFormValid}>
								Gửi tin nhắn
							</button>
						</div>
					</form>
				{:else}
					<div class="py-8 text-center">
						<h3 class="mb-3 text-2xl font-semibold text-gray-800">Cảm ơn bạn!</h3>
						<p class="mb-6 text-gray-600">
							Tin nhắn của bạn đã được gửi thành công. Chúng tôi sẽ liên hệ lại sớm nhất có thể.
						</p>
						<button onclick={() => (formSubmitted = false)} class="btn btn-primary">
							Gửi tin nhắn khác
						</button>
					</div>
				{/if}
			</div>

			<!-- Contact info -->
			<div class="reveal">
				<!-- Map placeholder -->
				<div class="mb-8 h-64 overflow-hidden rounded-xl bg-gray-200">
					<div class="flex h-full items-center justify-center bg-primary-50">
						<div class="text-center">
							<span class="text-primary-500">Bản đồ tương tác sẽ hiển thị ở đây</span>
						</div>
					</div>
				</div>

				{#each locations as location, i (i)}
					<div class="mb-6 rounded-xl bg-white p-6 shadow-md">
						<h3 class="mb-4 text-xl font-semibold text-gray-800">
							{location.name}
						</h3>

						<div class="space-y-4">
							<div class="flex">
								<span class="text-gray-600">{location.address}</span>
							</div>

							<div class="flex">
								<span class="text-gray-600">{location.phone}</span>
							</div>

							<div class="flex">
								<span class="text-gray-600">{location.email}</span>
							</div>

							<div class="flex">
								<span class="text-gray-600">{location.hours}</span>
							</div>
						</div>
					</div>
				{/each}

				<div class="mt-6">
					<h3 class="mb-4 text-xl font-semibold text-gray-800">Kết nối với chúng tôi</h3>
					<div class="flex space-x-4">
						<a
							href="/"
							class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white transition-colors hover:bg-primary-600"
							aria-label="Facebook"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-5 w-5"
								fill="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"
								/>
							</svg>
						</a>
						<!-- Corrected: Comment syntax for Zalo link -->
						<!--
            <a
              href="#" // Update with actual Zalo link/QR
              class="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
              aria-label="Zalo"
            >
              Add Zalo Icon SVG here
            </a>
            -->
						<a
							href="/"
							class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white transition-colors hover:bg-primary-600"
							aria-label="YouTube"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-5 w-5"
								fill="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"
								/>
							</svg>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
