<script lang="ts">
	import Header from '$lib/components/auth/AuthHeader.svelte';
	import background from '$lib/assets/backgrounds/background.webp';

	let { children } = $props();
</script>

<Header />
<main>
	<div
		class="auth-bg fixed flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8"
		style="background-image: url({background}); background-size: cover; background-position: center; position: relative;"
	>
		{@render children?.()}
	</div>
</main>

<style>
	.auth-bg::before {
		content: '';
		position: absolute;
		inset: 0;
		background: rgba(202, 202, 202, 0.369);
		z-index: 0;
	}
</style>
