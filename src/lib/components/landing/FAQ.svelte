<script lang="ts">
	// Changed: Updated FAQs for EnglishCoaching
	let faqs = [
		{
			question: 'EnglishCoaching phù hợp với đối tượng giáo viên nào?',
			answer:
				'EnglishCoaching được thiết kế cho mọi giáo viên tiếng Anh, từ tiểu học đến THPT, trung tâm ngoại ngữ, và cả gia sư. Bộ công cụ của chúng tôi giúp tiết kiệm thời gian chuẩn bị bài giảng, tạo hoạt động tương tác và quản lý lớp học hiệu quả, bất kể quy mô lớp học hay kinh nghiệm giảng dạy.'
		},
		{
			question: 'Các công cụ chính của EnglishCoaching là gì?',
			answer:
				'Các công cụ nổi bật bao gồm: Hệ thống quản lý lớp học (CRM), Thư viện Slide bài giảng, Kho Bài tập & Trò chơi tương tác, Công cụ tạo Worksheets, và Cộng đồng chia sẻ tài nguyên giữa các giáo viên. Chúng tôi liên tục cập nhật và bổ sung các tính năng mới.'
		},
		{
			question: 'Tôi có thể dùng thử EnglishCoaching miễn phí không?',
			answer:
				'Có, chúng tôi cung cấp gói dùng thử miễn phí với các tính năng cơ bản để bạn trải nghiệm nền tảng. Bạn có thể khám phá các công cụ chính và xem liệu EnglishCoaching có phù hợp với nhu cầu giảng dạy của mình hay không trước khi quyết định nâng cấp.'
		},
		{
			question: 'Chi phí sử dụng EnglishCoaching như thế nào?',
			answer:
				'Chúng tôi có nhiều gói đăng ký linh hoạt (hàng tháng/hàng năm) phù hợp với nhu cầu và ngân sách khác nhau. Vui lòng tham khảo trang Bảng giá để biết chi tiết về các tính năng và chi phí của từng gói. Chúng tôi cũng có ưu đãi đặc biệt cho các trường học và tổ chức giáo dục.'
		},
		{
			question: 'Dữ liệu của tôi và học sinh có được bảo mật không?',
			answer:
				'Bảo mật dữ liệu là ưu tiên hàng đầu của chúng tôi. EnglishCoaching tuân thủ các tiêu chuẩn bảo mật nghiêm ngặt để bảo vệ thông tin cá nhân của giáo viên và học sinh. Vui lòng xem Chính sách Bảo mật của chúng tôi để biết thêm chi tiết.'
		},
		{
			question: 'Tôi có thể tùy chỉnh tài liệu (slide, worksheet) không?',
			answer:
				'Hoàn toàn có thể. Hầu hết các tài liệu trong thư viện của chúng tôi đều cho phép bạn tùy chỉnh để phù hợp với nội dung bài giảng và đối tượng học sinh cụ thể của mình. Bạn có thể chỉnh sửa văn bản, thêm hình ảnh, hoặc thay đổi cấu trúc.'
		},
		{
			question: 'EnglishCoaching có hỗ trợ kỹ thuật không?',
			answer:
				'Có, đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giải đáp thắc mắc và hỗ trợ bạn trong quá trình sử dụng. Bạn có thể liên hệ qua email, chat trực tuyến hoặc tham khảo Trung tâm Trợ giúp với các bài viết hướng dẫn chi tiết.'
		},
		{
			question: 'Tôi có thể đề xuất tính năng mới không?',
			answer:
				'Chúng tôi luôn lắng nghe ý kiến đóng góp từ cộng đồng giáo viên. Nếu bạn có ý tưởng về tính năng mới hoặc cải tiến, vui lòng chia sẻ với chúng tôi qua kênh phản hồi. Những đóng góp của bạn giúp EnglishCoaching ngày càng hoàn thiện hơn.'
		}
	];

	let openIndex = $state(-1);

	function toggleFaq(index: number) {
		openIndex = openIndex === index ? -1 : index;
	}
</script>

<section id="faq" class="section bg-white">
	<div class="container mx-auto px-4 md:px-8">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="reveal mb-6 text-primary-500">Câu hỏi thường gặp</h2>
			<p class="reveal text-lg text-gray-600">
				Tìm câu trả lời cho các thắc mắc phổ biến về tính năng, cách sử dụng, chi phí và các vấn đề
				khác liên quan đến EnglishCoaching.
			</p>
		</div>

		<div class="mx-auto max-w-3xl">
			<div class="space-y-4">
				{#each faqs as faq, i (i)}
					<div
						class="reveal overflow-hidden rounded-lg border border-gray-200"
						style="transition-delay: {i * 50}ms"
					>
						<button
							onclick={() => toggleFaq(i)}
							class="flex w-full items-center justify-between bg-white p-5 text-left transition-colors hover:bg-gray-50"
						>
							<span class="font-medium text-gray-800">{faq.question}</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class={`h-5 w-5 text-primary-500 transition-transform ${openIndex === i ? 'rotate-180 transform' : ''}`}
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M19 9l-7 7-7-7"
								/>
							</svg>
						</button>

						{#if openIndex === i}
							<div class="border-t border-gray-200 bg-gray-50 p-5">
								<p class="text-gray-600">{faq.answer}</p>
							</div>
						{/if}
					</div>
				{/each}
			</div>

			<div class="reveal mt-12 text-center">
				<p class="mb-4 text-gray-600">Bạn vẫn còn câu hỏi? Đừng ngần ngại liên hệ với chúng tôi!</p>
				<a href="/#contact" class="btn btn-primary">Liên hệ hỗ trợ</a>
			</div>
		</div>
	</div>
</section>
