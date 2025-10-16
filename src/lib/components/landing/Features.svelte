<script>
	let features = [
		{
			icon: 'crm',
			title: 'Quản lý lớp học hiệu quả',
			description:
				'Theo dõi tiến độ học sinh, quản lý lịch học và giao tiếp dễ dàng với phụ huynh qua CRM tích hợp.'
		},
		{
			icon: 'interactive',
			title: 'Bài tập & Trò chơi tương tác',
			description:
				'Thu hút học sinh bằng các bài tập và trò chơi vui nhộn, củng cố kiến thức ngữ pháp và từ vựng.'
		},
		{
			icon: 'slides',
			title: 'Slide bài giảng sẵn có',
			description:
				'Tiết kiệm thời gian chuẩn bị với thư viện slide bài giảng chuyên nghiệp, dễ dàng tùy chỉnh.'
		},
		{
			icon: 'worksheets',
			title: 'Worksheets đa dạng',
			description:
				'Truy cập kho worksheet phong phú, phù hợp với nhiều trình độ và chủ đề khác nhau.'
		},
		{
			icon: 'time',
			title: 'Tiết kiệm thời gian tối đa',
			description:
				'Giảm thiểu công việc soạn bài thủ công, tập trung vào việc giảng dạy và tương tác với học sinh.'
		},
		{
			icon: 'community',
			title: 'Cộng đồng giáo viên',
			description:
				'Chia sẻ kinh nghiệm, tài liệu và học hỏi từ các giáo viên tiếng Anh khác trong cộng đồng.'
		}
	];
</script>

<section id="features" class="section bg-white">
	<div class="container mx-auto px-4 md:px-8">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="reveal mb-6 text-primary-500">Tại sao chọn EnglishCoaching?</h2>
			<p class="reveal text-lg text-gray-600">
				Chúng tôi cung cấp bộ công cụ toàn diện giúp giáo viên tiếng Anh tối ưu hóa quy trình làm
				việc, nâng cao chất lượng bài giảng và tạo hứng thú cho học sinh.
			</p>
		</div>

		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each features as feature, i (i)}
				<div
					class="reveal rounded-xl bg-gray-50 p-6 shadow-sm transition-shadow hover:shadow-md"
					style="transition-delay: {i * 100}ms"
				>
					<div
						class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-500"
					>
						{#if feature.icon === 'crm'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
								/>
							</svg>
						{:else if feature.icon === 'interactive'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
								/>
							</svg>
						{:else if feature.icon === 'slides'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
								/>
							</svg>
						{:else if feature.icon === 'worksheets'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
								/>
							</svg>
						{:else if feature.icon === 'time'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
						{:else if feature.icon === 'community'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
								/>
							</svg>
						{/if}
					</div>

					<h3 class="mb-2 text-xl font-semibold text-gray-800">
						{feature.title}
					</h3>
					<p class="text-gray-600">{feature.description}</p>
				</div>
			{/each}
		</div>

		<div class="reveal mt-16 text-center">
			<a href="/#tools" class="btn btn-primary">Khám phá các công cụ</a>
		</div>
	</div>
</section>
