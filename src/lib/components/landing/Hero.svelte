<script lang="ts">
	// Removed unused onMount import

	// Use $state for reactive variables
	let isVisible = $state(false);

	// Use $effect to run code after the component mounts
	$effect(() => {
		const timer = setTimeout(() => {
			isVisible = true;
		}, 100);

		// Cleanup function for the effect
		return () => clearTimeout(timer);
	});
</script>

<section
	class="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary-500"
>
	<!-- Background pattern/image -->
	<div class="absolute inset-0 z-0 bg-gradient-to-r from-primary-600 to-primary-500"></div>
	<div class="absolute inset-0 z-0 opacity-10">
		<svg
			viewBox="0 0 100 100"
			preserveAspectRatio="xMidYMid slice"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
					<path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill="url(#grid)" />
		</svg>
	</div>

	<div class="absolute top-0 right-0 z-0 h-full w-full opacity-20 md:w-1/2">
		<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
			<path
				fill="#FFFFFF"
				d="M37.1,-57.8C49.9,-52.8,63.4,-46.2,71.3,-34.9C79.2,-23.5,81.5,-7.5,79.5,8.2C77.6,23.9,71.4,39.5,60.9,49.8C50.4,60,35.7,65,21.3,67.4C6.9,69.7,-7.4,69.5,-21.1,66.2C-34.8,62.9,-47.9,56.6,-57.3,46.3C-66.8,36,-72.5,21.9,-73.5,7.5C-74.5,-6.8,-70.7,-21.4,-63.4,-33.9C-56.1,-46.4,-45.3,-56.7,-33.1,-62.3C-20.9,-67.9,-7.3,-68.9,3.5,-64.3C14.2,-59.8,24.3,-62.8,37.1,-57.8Z"
				transform="translate(100 100)"
			/>
		</svg>
	</div>

	<div class="relative z-10 container mx-auto px-4 pt-24 pb-16 md:px-8 md:pt-32 md:pb-24">
		<div class="grid items-center gap-12 md:grid-cols-2">
			<!-- Text content -->
			<div class="max-w-xl text-white">
				<span
					class={`mb-6 inline-block transform rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
				>
					Ít chuẩn bị hơn, dạy nhiều hơn
				</span>

				<h1
					class={`mb-6 transform transition-all delay-100 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
				>
					Hợp lý hóa quy trình giảng dạy tiếng Anh của bạn
				</h1>

				<p
					class={`mb-8 transform text-lg text-white/90 transition-all delay-200 duration-700 md:text-xl ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
				>
					Truy cập bộ công cụ toàn diện bao gồm CRM, bài tập tương tác, slide bài giảng, trò chơi
					hấp dẫn và worksheet sẵn sàng sử dụng. Dành ít thời gian chuẩn bị hơn và nhiều thời gian
					hơn để truyền cảm hứng cho học sinh của bạn.
				</p>

				<div
					class={`flex transform flex-col gap-4 transition-all delay-300 duration-700 sm:flex-row ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
				>
					<a href="/#tools" class="btn btn-accent"> Khám phá Công cụ </a>
					<a href="/signup" class="btn bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
						Đăng ký Miễn phí
					</a>
				</div>

				<div
					class={`mt-12 grid transform grid-cols-3 gap-6 transition-all delay-400 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
				>
					<div class="text-center">
						<div class="text-3xl font-bold text-accent-500">1000+</div>
						<div class="text-sm text-white/80">Tài nguyên</div>
					</div>
					<div class="text-center">
						<div class="text-3xl font-bold text-accent-500">500+</div>
						<div class="text-sm text-white/80">Giáo viên</div>
					</div>
					<div class="text-center">
						<div class="text-3xl font-bold text-accent-500">95%</div>
						<div class="text-sm text-white/80">Tiết kiệm Thời gian</div>
					</div>
				</div>
			</div>

			<!-- Image/Illustration -->
			<div
				class={`flex transform justify-center transition-all delay-300 duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}
			>
				<div class="relative w-full max-w-md">
					<!-- Main image container with gradient border -->
					<div class="overflow-hidden rounded-2xl border-2 border-white/20 shadow-xl">
						<img
							src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
							alt="Giáo viên sử dụng công cụ kỹ thuật số để lập kế hoạch bài học"
							class="h-auto w-full object-cover"
						/>
					</div>

					<!-- Floating card elements -->
					<div class="absolute -bottom-5 -left-5 max-w-[160px] rounded-lg bg-white p-4 shadow-lg">
						<div class="mb-2 flex items-center gap-2">
							<div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-4 w-4 text-white"
									viewBox="0 0 20 20"
									fill="currentColor"
								>
									<path
										fill-rule="evenodd"
										d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
										clip-rule="evenodd"
									/>
								</svg>
							</div>
							<span class="font-medium text-gray-800">Công cụ Soạn bài</span>
						</div>
						<p class="text-xs text-gray-600">Slide & worksheet làm sẵn</p>
					</div>

					<div class="absolute -top-5 -right-5 max-w-[160px] rounded-lg bg-white p-4 shadow-lg">
						<div class="mb-2 flex items-center gap-2">
							<div
								class="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500"
							></div>
							<span class="font-medium text-gray-800">Tương tác HS</span>
						</div>
						<p class="text-xs text-gray-600">Trò chơi & hoạt động tương tác</p>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Wave divider -->
	<div class="absolute right-0 bottom-0 left-0">
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" class="h-auto w-full">
			<path
				fill="#ffffff"
				fill-opacity="1"
				d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
			></path>
		</svg>
	</div>
</section>
