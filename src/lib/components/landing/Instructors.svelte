<script lang="ts">
	// Changed: Renamed 'instructors' to 'teamMembers' and updated content
	let teamMembers = [
		{
			name: 'Cô Lan Anh', // Changed name
			role: 'Chuyên gia Sư phạm', // Changed 'language' to 'role'
			image:
				'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Placeholder image
			credentials: 'Thạc sĩ Giáo dục học, ĐH Sư phạm Hà Nội', // Changed credentials
			experience: '15+ năm kinh nghiệm giảng dạy Tiếng Anh', // Changed experience
			bio: 'Cô Lan Anh đảm bảo các công cụ của EnglishCoaching phù hợp với thực tiễn giảng dạy và hiệu quả sư phạm.', // Changed bio
			social: {
				linkedin: '#',
				twitter: '#'
			}
		},
		{
			name: 'Anh Minh Quân', // Changed name
			role: 'Trưởng nhóm Phát triển', // Changed 'language' to 'role'
			image:
				'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Placeholder image
			credentials: 'Kỹ sư Phần mềm, ĐH Bách Khoa', // Changed credentials
			experience: '10+ năm phát triển ứng dụng giáo dục', // Changed experience
			bio: 'Anh Quân dẫn dắt đội ngũ kỹ thuật xây dựng nền tảng EnglishCoaching mạnh mẽ, ổn định và dễ sử dụng.', // Changed bio
			social: {
				linkedin: '#',
				twitter: '#'
			}
		},
		{
			name: 'Chị Thuỳ Linh', // Changed name
			role: 'Thiết kế Trải nghiệm Học tập', // Changed 'language' to 'role'
			image:
				'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Placeholder image, changed
			credentials: 'Chuyên gia Thiết kế UX/UI', // Changed credentials
			experience: '8+ năm thiết kế sản phẩm số', // Changed experience
			bio: 'Chị Linh tập trung vào việc tạo ra giao diện thân thiện, hấp dẫn và tối ưu cho trải nghiệm học tập của học sinh.', // Changed bio
			social: {
				linkedin: '#',
				twitter: '#'
			}
		},
		{
			name: 'Thầy Hoàng Nam', // Changed name
			role: 'Chuyên gia Nội dung', // Changed 'language' to 'role'
			image:
				'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Placeholder image
			credentials: 'Tiến sĩ Ngôn ngữ Anh', // Changed credentials
			experience: '12+ năm biên soạn tài liệu giảng dạy', // Changed experience
			bio: 'Thầy Nam chịu trách nhiệm xây dựng kho tài liệu, bài tập và slide chất lượng cao cho EnglishCoaching.', // Changed bio
			social: {
				linkedin: '#',
				twitter: '#'
			}
		}
	];
</script>

<section id="team" class="section bg-white">
	<div class="container mx-auto px-4 md:px-8">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="reveal mb-6 text-primary-500">Gặp gỡ Đội ngũ Chuyên gia</h2>
			<p class="reveal text-lg text-gray-600">
				Đội ngũ của chúng tôi gồm các nhà giáo dục tâm huyết và chuyên gia công nghệ, cùng nhau tạo
				ra những công cụ tốt nhất cho giáo viên tiếng Anh.
			</p>
		</div>

		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
			{#each teamMembers as member, i (i)}
				<div
					class="reveal overflow-hidden rounded-xl bg-gray-50 shadow-sm transition-shadow hover:shadow-md"
					style="transition-delay: {i * 100}ms"
				>
					<div class="h-64 overflow-hidden">
						<img src={member.image} alt={member.name} class="h-full w-full object-cover" />
					</div>

					<div class="p-6">
						<div
							class="mb-3 inline-block rounded bg-accent-500 px-2 py-1 text-xs font-medium text-white"
						>
							{member.role}
						</div>

						<h3 class="mb-1 text-xl font-semibold text-gray-800">{member.name}</h3>
						<p class="mb-3 text-sm text-gray-500">{member.credentials}</p>

						<div class="mb-4 rounded bg-primary-50 p-3">
							<p class="text-sm text-primary-700">{member.experience}</p>
						</div>

						<p class="mb-4 text-sm text-gray-600">{member.bio}</p>

						<div class="flex items-center space-x-3">
							<a
								href={member.social.linkedin}
								class="text-gray-400 transition-colors hover:text-primary-500"
								aria-label="LinkedIn"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-5 w-5"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
									/>
								</svg>
							</a>
							<a
								href={member.social.twitter}
								class="text-gray-400 transition-colors hover:text-primary-500"
								aria-label="Twitter"
							>
							</a>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<div
			class="reveal mt-16 flex flex-col items-center gap-8 rounded-2xl bg-gray-50 p-8 md:flex-row md:p-12"
		>
			<div class="md:w-1/2">
				<h3 class="mb-4 text-2xl font-bold text-gray-800">Tham gia cùng EnglishCoaching</h3>
				<p class="mb-6 text-gray-600">
					Bạn là nhà giáo dục, nhà phát triển, hay nhà thiết kế tâm huyết với việc cải thiện công cụ
					dạy học? Chúng tôi luôn tìm kiếm những tài năng để cùng phát triển.
				</p>
				<a href="/#careers" class="btn btn-primary">Xem vị trí tuyển dụng</a>
			</div>

			<div class="md:w-1/2">
				<ul class="space-y-3">
					<li class="flex items-start">
						<span class="text-gray-700">Môi trường làm việc năng động, sáng tạo</span>
					</li>
					<li class="flex items-start">
						<span class="text-gray-700">Cơ hội đóng góp vào sản phẩm ý nghĩa</span>
					</li>
					<li class="flex items-start">
						<span class="text-gray-700">Chế độ đãi ngộ cạnh tranh</span>
					</li>
					<li class="flex items-start">
						<span class="text-gray-700">Cơ hội phát triển chuyên môn</span>
					</li>
				</ul>
			</div>
		</div>
	</div>
</section>
