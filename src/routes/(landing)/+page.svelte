<script lang="ts">
	import Hero from '$lib/components/landing/Hero.svelte';
	import Features from '$lib/components/landing/Features.svelte';
	import CoursesCatalog from '$lib/components/landing/CoursesCatalog.svelte';
	import Instructors from '$lib/components/landing/Instructors.svelte';
	import Testimonials from '$lib/components/landing/Testimonials.svelte';
	import FAQ from '$lib/components/landing/FAQ.svelte';
	import ContactSection from '$lib/components/landing/ContactSection.svelte';
</script>

<svelte:head>
	<title>ChillTeacher - Nâng tầm chất lượng cuộc sống của giáo viên</title>
</svelte:head>

<Hero />
<Features />
<CoursesCatalog />
<Instructors />
<Testimonials />
<FAQ />
<ContactSection />
