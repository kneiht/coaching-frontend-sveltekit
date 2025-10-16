<script lang="ts">
	import { slide } from 'svelte/transition';
	let { items } = $props();
</script>

<!-- Sidebar: Desktop -->
<!-- <aside
	class="bg-base-100 border-base-200 sticky top-16 hidden h-[calc(100vh-4rem)] min-h-0 w-64 flex-col gap-2 border-r px-4 py-6 lg:flex"
	transition:slide={{ duration: 200 }}
>
	<nav class="flex flex-col items-start justify-start gap-1">
		{#each items as item, i (i)}
			<a href={item.href} class="btn btn-ghost w-full">
				<span class="text-lg">{item.icon}</span>
				<span class="">{item.name}</span>
			</a>
		{/each}
	</nav>
</aside> -->

<aside
	class="card sticky top-16 hidden h-[calc(100vh-4.5rem)] min-h-0 w-48 flex-col gap-2 bg-base-100 px-1 py-6 shadow-sm transition-shadow duration-300 hover:shadow-xl lg:flex"
>
	<div class="card-body px-2">
		<nav class="flex flex-col gap-1">
			{#each items as item, i (i)}
				<a href={item.href} class="btn w-full btn-ghost" style="justify-content: start;">
					<span class="text-lg">{item.icon}</span>
					<span class="">{item.name}</span>
				</a>
			{/each}
		</nav>
	</div>
</aside>
