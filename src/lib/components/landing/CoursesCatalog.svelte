<script lang="ts">
	// Removed unused onMount import

	// Define types for better type safety
	interface Course {
		id: number;
		language: string;
		level: string;
		title: string;
		price: string;
		duration: string;
		format: string;
		image: string;
	}

	type CourseCategory = 'popular' | 'beginner' | 'business' | 'intensive';

	// Use $state for reactive variables
	let selectedTab = $state<CourseCategory>('popular');
	let isExpanded = $state(false);

	// Keep courses as a regular variable since it's static data
	const courses: Record<CourseCategory, Course[]> = {
		popular: [
			{
				id: 1,
				language: 'English',
				level: 'Beginner to Advanced',
				title: 'Business English',
				price: '$299',
				duration: '12 weeks',
				format: 'Hybrid',
				image:
					'https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 2,
				language: 'Spanish',
				level: 'Beginner',
				title: 'Spanish for Travelers',
				price: '$199',
				duration: '8 weeks',
				format: 'Online',
				image:
					'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 3,
				language: 'Mandarin',
				level: 'Beginner to Intermediate',
				title: 'Chinese Characters Mastery',
				price: '$349',
				duration: '16 weeks',
				format: 'In-person',
				image:
					'https://images.unsplash.com/photo-1559710286-58d6e7f56649?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 4,
				language: 'French',
				level: 'Intermediate',
				title: 'French Culture & Conversation',
				price: '$249',
				duration: '10 weeks',
				format: 'Hybrid',
				image:
					'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			}
		],
		beginner: [
			{
				id: 5,
				language: 'Japanese',
				level: 'Beginner',
				title: 'Introduction to Japanese',
				price: '$229',
				duration: '10 weeks',
				format: 'Online',
				image:
					'https://images.unsplash.com/photo-1616587894289-86480e533129?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 6,
				language: 'German',
				level: 'Beginner',
				title: 'German Foundations',
				price: '$219',
				duration: '8 weeks',
				format: 'Online',
				image:
					'https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 7,
				language: 'Italian',
				level: 'Beginner',
				title: 'Italian for Foodies',
				price: '$189',
				duration: '6 weeks',
				format: 'Hybrid',
				image:
					'https://images.unsplash.com/photo-1566591958450-61a3bc8f11f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			}
		],
		business: [
			{
				id: 8,
				language: 'English',
				level: 'Intermediate to Advanced',
				title: 'Business Presentations',
				price: '$329',
				duration: '8 weeks',
				format: 'Hybrid',
				image:
					'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 9,
				language: 'Mandarin',
				level: 'Intermediate',
				title: 'Business Chinese',
				price: '$379',
				duration: '12 weeks',
				format: 'In-person',
				image:
					'https://images.unsplash.com/photo-1518709414768-a88981a4515d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 10,
				language: 'German',
				level: 'Advanced',
				title: 'Technical German',
				price: '$399',
				duration: '14 weeks',
				format: 'Hybrid',
				image:
					'https://images.unsplash.com/photo-1522516470551-a64f860af507?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			}
		],
		intensive: [
			{
				id: 11,
				language: 'Spanish',
				level: 'Beginner to Intermediate',
				title: 'Spanish Immersion',
				price: '$499',
				duration: '4 weeks',
				format: 'In-person',
				image:
					'https://images.unsplash.com/photo-1464039397811-476f652a343b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			},
			{
				id: 12,
				language: 'French',
				level: 'Beginner to Advanced',
				title: 'Intensive French',
				price: '$599',
				duration: '6 weeks',
				format: 'In-person',
				image:
					'https://images.unsplash.com/photo-1541890289-b86df5bafd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
			}
		]
	};

	// Add type annotation for the tab parameter
	function selectTab(tab: CourseCategory) {
		selectedTab = tab;
		isExpanded = false; // Reset expansion when changing tabs
	}

	function toggleExpand() {
		isExpanded = !isExpanded;
	}

	// Use $derived for computed values
	let displayedCourses = $derived(
		isExpanded ? courses[selectedTab] : courses[selectedTab].slice(0, 3)
	);
</script>

<section id="courses" class="section bg-gray-50">
	<div class="container mx-auto px-4 md:px-8">
		<div class="mx-auto mb-16 max-w-3xl text-center">
			<h2 class="reveal mb-6 text-primary-500">Our Language Courses</h2>
			<p class="reveal text-lg text-gray-600">
				Discover our wide range of language programs designed to help you achieve your specific
				goals, whether for business, travel, or personal growth.
			</p>
		</div>

		<!-- Course Tabs -->
		<div class="reveal mb-12 flex flex-wrap justify-center gap-2">
			<button
				class={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${selectedTab === 'popular' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
				onclick={() => selectTab('popular')}
			>
				Most Popular
			</button>
			<button
				class={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${selectedTab === 'beginner' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
				onclick={() => selectTab('beginner')}
			>
				Beginner Friendly
			</button>
			<button
				class={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${selectedTab === 'business' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
				onclick={() => selectTab('business')}
			>
				Business Language
			</button>
			<button
				class={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${selectedTab === 'intensive' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
				onclick={() => selectTab('intensive')}
			>
				Intensive Programs
			</button>
		</div>

		<!-- Course Cards -->
		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each displayedCourses as course, i (i)}
				<div
					class="reveal overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg"
					style="transition-delay: {i * 100}ms"
				>
					<div class="relative h-48 overflow-hidden">
						<img
							src={course.image}
							alt={course.title}
							class="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
						/>
						<div
							class="absolute top-4 left-4 rounded bg-accent-500 px-2 py-1 text-xs font-medium text-white"
						>
							{course.language}
						</div>
						<div
							class="absolute top-4 right-4 rounded bg-white/90 px-2 py-1 text-xs font-medium text-primary-500 backdrop-blur-sm"
						>
							{course.level}
						</div>
					</div>

					<div class="p-6">
						<h3 class="mb-2 text-xl font-semibold text-gray-800">
							{course.title}
						</h3>

						<div class="mb-4 flex flex-wrap gap-3">
							<div class="flex items-center text-sm text-gray-600">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="mr-1 h-4 w-4 text-primary-500"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
								{course.duration}
							</div>

							<div class="flex items-center text-sm text-gray-600">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="mr-1 h-4 w-4 text-primary-500"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
									/>
								</svg>
								{course.format}
							</div>
						</div>

						<div class="mt-4 flex items-center justify-between">
							<span class="text-xl font-bold text-primary-500">{course.price}</span>
							<a href={`#course-${course.id}`} class="px-4 py-2 text-sm btn-outline btn-sm"
								>Learn More</a
							>
						</div>
					</div>
				</div>
			{/each}
		</div>

		{#if courses[selectedTab].length > 3}
			<div class="reveal mt-10 text-center">
				<button onclick={toggleExpand} class="btn btn-outline">
					{isExpanded ? 'Show Less' : 'View All Courses'}
				</button>
			</div>
		{/if}

		<!-- Call to action -->
		<div
			class="reveal relative mt-20 overflow-hidden rounded-2xl bg-primary-500 p-8 text-white md:p-12"
		>
			<div class="absolute inset-0 opacity-10">
				<svg
					viewBox="0 0 100 100"
					preserveAspectRatio="xMidYMid slice"
					xmlns="http://www.w3.org/2000/svg"
				>
					<defs>
						<pattern id="grid2" width="10" height="10" patternUnits="userSpaceOnUse">
							<path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5" />
						</pattern>
					</defs>
					<rect width="100%" height="100%" fill="url(#grid2)" />
				</svg>
			</div>

			<div class="relative z-10 md:max-w-xl">
				<h3 class="mb-4 text-2xl font-bold md:text-3xl">Not sure which course is right for you?</h3>
				<p class="mb-8 text-white/90">
					Our language experts can help you choose the perfect course based on your current level,
					goals, and learning style.
				</p>
				<div class="flex flex-col gap-4 sm:flex-row">
					<a href="/#contact" class="btn bg-white text-primary-500 hover:bg-gray-100"
						>Schedule a Consultation</a
					>
					<a
						href="/#assessment"
						class="bg-opacity-50 hover:bg-opacity-70 btn bg-primary-400 text-white"
						>Take Level Assessment</a
					>
				</div>
			</div>
		</div>
	</div>
</section>
