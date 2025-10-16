<script lang="ts">
	import '../app.css';
	import init from '$lib/stores/init';
	let { children } = $props();

	// Initialize the app once the user and theme stores are ready
	// This is to prevent flashes of unstyled content
	$effect(() => {
		init().then((isReady) => {
			if (isReady) {
				document.body.classList.remove('opacity-0');
			}
		});
	});
</script>

{@render children?.()}
