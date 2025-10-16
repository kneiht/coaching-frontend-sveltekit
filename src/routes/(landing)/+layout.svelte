<script lang="ts">
	import Footer from '$lib/components/landing/Footer.svelte';
	import Header from '$lib/components/landing/Header.svelte';

	import { afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	let { children } = $props();

	// Declare a variable to hold the observer
	let observer: IntersectionObserver;

	// Define the options for the observer
	const observerOptions = {
		root: null,
		rootMargin: '0px',
		threshold: 0.1
	};

	// Function to observe the reveals
	function observeReveals() {
		document.querySelectorAll('.reveal:not(.active)').forEach((element) => {
			observer.observe(element);
		});
	}

	// On mount, create the observer and observe the reveals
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

	// After navigation, remove the active class from all reveals
	afterNavigate(() => {
		observeReveals();
	});
</script>

<Header />

<main class="overflow-auto">
	{@render children?.()}
</main>

<Footer />
