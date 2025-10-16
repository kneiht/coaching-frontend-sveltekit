<script lang="ts">
	import Footer from '$lib/components/shared/Footer.svelte';
	import Header from '$lib/components/shared/Header.svelte';

	import { onMount } from 'svelte';
	let { children } = $props();

	let observer: IntersectionObserver;

	const observerOptions = {
		root: null,
		rootMargin: '0px',
		threshold: 0.1
	};

	function observeReveals() {
		document.querySelectorAll('.reveal:not(.active)').forEach((element) => {
			observer.observe(element);
		});
	}

	onMount(() => {
		observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('active');
						observer.unobserve(entry.target);
					}
				});
			},

			observerOptions
		);

		observeReveals();
	});

	import { afterNavigate } from '$app/navigation';
	afterNavigate(() => {
		observeReveals();
	});
</script>

<Header />

<main class="overflow-auto">
	{@render children?.()}
</main>

<Footer />
