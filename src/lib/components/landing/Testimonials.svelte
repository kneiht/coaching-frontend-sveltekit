<script lang="ts">
	// Removed unused onMount import

	// Define Testimonial interface
	interface Testimonial {
		id: number;
		quote: string;
		author: string;
		position: string; // Represents teacher's role or level
		school: string; // Changed from company to school/institution
		image: string;
		rating: number;
	}

	// Use $state for reactive variables
	let currentIndex = $state(0);
	// intervalId doesn't need to be state, just a regular variable
	let intervalId: ReturnType<typeof setInterval> | undefined;

	// Add type annotation for the testimonials array
	// Changed: Updated testimonial content for EnglishCoaching
	const testimonials: Testimonial[] = [
		{
			id: 1,
			quote:
				'EnglishCoaching đã thay đổi hoàn toàn cách tôi chuẩn bị bài giảng. Các slide và worksheet có sẵn giúp tôi tiết kiệm hàng giờ mỗi tuần!',
			author: 'Cô Mai Anh',
			position: 'Giáo viên Tiếng Anh THCS',
			school: 'Trường THCS XYZ, Hà Nội', // Changed field name and content
			image:
				'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', // Placeholder
			rating: 5
		},
		{
			id: 2,
			quote:
				'Học sinh của tôi rất thích các trò chơi tương tác. Lớp học trở nên sôi nổi hơn hẳn và các em tiếp thu kiến thức hiệu quả hơn.',
			author: 'Thầy Bảo Nam',
			position: 'Giáo viên Tiếng Anh Tiểu học',
			school: 'Trường Tiểu học ABC, TP. HCM', // Changed field name and content
			image:
				'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', // Placeholder
			rating: 5
		},
		{
			id: 3,
			quote:
				'Công cụ CRM rất hữu ích trong việc theo dõi tiến độ của từng học sinh và giao tiếp với phụ huynh. Mọi thứ được quản lý tập trung và khoa học.',
			author: 'Cô Thanh Thảo',
			position: 'Tổ trưởng chuyên môn Anh',
			school: 'Trường THPT DEF, Đà Nẵng', // Changed field name and content
			image:
				'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', // Placeholder, changed
			rating: 4
		},
		{
			id: 4,
			quote:
				'Là một giáo viên mới, tôi thấy kho tài liệu và cộng đồng chia sẻ kinh nghiệm trên EnglishCoaching vô cùng giá trị. Tôi đã học hỏi được rất nhiều.',
			author: 'Thầy Minh Đức',
			position: 'Giáo viên Tiếng Anh',
			school: 'Trung tâm Anh ngữ GHI', // Changed field name and content
			image:
				'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', // Placeholder
			rating: 5
		}
	];

	function next() {
		currentIndex = (currentIndex + 1) % testimonials.length;
		resetInterval();
	}

	function prev() {
		currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
		resetInterval();
	}

	// Add type annotation for the index parameter
	function goToSlide(index: number) {
		currentIndex = index;
		resetInterval();
	}

	function resetInterval() {
		if (intervalId) clearInterval(intervalId);
		startInterval();
	}

	function startInterval() {
		intervalId = setInterval(() => {
			// Svelte 5 runes update state directly
			currentIndex = (currentIndex + 1) % testimonials.length;
		}, 8000);
	}

	// Use $effect for lifecycle logic and side effects
	$effect(() => {
		startInterval();

		// Cleanup function for the effect
		return () => {
			if (intervalId) clearInterval(intervalId);
		};
	});
</script>

<section id="testimonials" class="section relative overflow-hidden bg-primary-500 text-white">
	<!-- Background patterns -->
	<div class="absolute inset-0 opacity-10">
		<svg
			viewBox="0 0 100 100"
			preserveAspectRatio="xMidYMid slice"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<pattern id="grid3" width="10" height="10" patternUnits="userSpaceOnUse">
					<path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill="url(#grid3)" />
		</svg>
	</div>

	<div class="relative z-10 container mx-auto px-4 md:px-8">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="reveal mb-6 text-white">Giáo viên nói gì về EnglishCoaching?</h2>
			<p class="reveal text-lg text-white/90">
				Lắng nghe chia sẻ từ các giáo viên đã và đang sử dụng EnglishCoaching để nâng cao hiệu quả
				giảng dạy và tiết kiệm thời gian.
			</p>
		</div>

		<div class="mx-auto max-w-4xl">
			<!-- Testimonial slider -->
			<div class="reveal relative rounded-2xl bg-white p-8 shadow-xl md:p-12">
				{#each testimonials as testimonial, i (testimonial.id)}
					{#if i === currentIndex}
						<div class="opacity-100 transition-opacity duration-500">
							<div class="mb-4 text-accent-500">
								{#each Array(testimonial.rating) as _, i (i)}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										class="inline-block h-5 w-5"
										viewBox="0 0 20 20"
										fill="currentColor"
									>
										<path
											d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
										/>
									</svg>
								{/each}
							</div>

							<p class="mb-8 text-xl text-gray-800 italic md:text-2xl">"{testimonial.quote}"</p>

							<div class="flex items-center">
								<img
									src={testimonial.image}
									alt={testimonial.author}
									class="mr-4 h-14 w-14 rounded-full object-cover"
								/>
								<div>
									<div class="font-semibold text-gray-800">{testimonial.author}</div>
									<div class="text-sm text-gray-600">
										{testimonial.position}, {testimonial.school}
									</div>
								</div>
							</div>
						</div>
					{/if}
				{/each}

				<!-- Navigation arrows -->
				<button
					onclick={prev}
					class="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-colors hover:bg-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:outline-none"
					aria-label="Xem nhận xét trước"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-5 w-5"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M15 19l-7-7 7-7"
						/>
					</svg>
				</button>

				<button
					onclick={next}
					class="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-colors hover:bg-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:outline-none"
					aria-label="Xem nhận xét tiếp theo"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-5 w-5"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M9 5l7 7-7 7"
						/>
					</svg>
				</button>
			</div>

			<!-- Testimonial indicators -->
			<div class="mt-8 flex justify-center space-x-2">
				{#each Array(testimonials.length) as _, i (i)}
					<button
						onclick={() => goToSlide(i)}
						class={`h-3 w-3 rounded-full transition-colors focus:outline-none ${currentIndex === i ? 'bg-white' : 'bg-white/30 hover:bg-white/50'}`}
						aria-label={`Go to testimonial ${i + 1}`}
					></button>
				{/each}
			</div>
		</div>

		<!-- Stats -->

		<div class="reveal mt-20 grid grid-cols-2 gap-8 text-center md:grid-cols-4">
			<div class="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
				<div class="mb-2 text-4xl font-bold text-accent-500">5+</div>
				<div class="text-white/90">Giờ tiết kiệm/tuần</div>
			</div>
			<div class="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
				<div class="mb-2 text-4xl font-bold text-accent-500">1000+</div>
				<div class="text-white/90">Tài nguyên sẵn có</div>
			</div>
			<div class="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
				<div class="mb-2 text-4xl font-bold text-accent-500">500+</div>
				<div class="text-white/90">Giáo viên tin dùng</div>
			</div>
			<div class="rounded-lg bg-white/10 p-6 backdrop-blur-sm">
				<div class="mb-2 text-4xl font-bold text-accent-500">95%</div>
				<div class="text-white/90">Hài lòng về công cụ</div>
			</div>
		</div>
	</div>
</section>
