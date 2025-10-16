<script lang="ts">
	import '../app.css';
	import init from '$lib/stores/init';
	let { children } = $props();

	$effect(() => {
		init().then((result) => {
			if (result) {
				document.body.classList.remove('opacity-0');
			}
		});
	});
</script>

{@render children?.()}
