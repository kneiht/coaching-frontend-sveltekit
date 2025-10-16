<script lang="ts">
	import Header from '$lib/components/shared/Header.svelte';
	import background from '$lib/assets/backgrounds/background_1.webp';

	let { children } = $props();
</script>

<Header />
<main>
	<div
		class="login-bg fixed flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8"
		style="background-image: url({background}); background-size: cover; background-position: center; position: relative;"
	>
		{@render children?.()}
	</div>
</main>

<style>
	.login-bg::before {
		content: '';
		position: absolute;
		inset: 0;
		background: rgba(80, 88, 118, 0.369); /* Lớp phủ tối để dễ đọc */
		z-index: 0;
	}
</style>
