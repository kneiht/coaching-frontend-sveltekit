<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		open?: boolean;
		variant?: 'arrow' | 'plus';
		class?: string;
		children?: Snippet;
	}

	let {
		title,
		open = $bindable(false),
		variant = 'arrow',
		class: className = '',
		children
	}: Props = $props();

	const collapseClasses = $derived(() => {
		let base = 'collapse bg-base-200';
		if (variant === 'arrow') base += ' collapse-arrow';
		if (variant === 'plus') base += ' collapse-plus';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class={collapseClasses()}>
	<input type="checkbox" bind:checked={open} />
	<div class="collapse-title text-xl font-medium">
		{title}
	</div>
	<div class="collapse-content">
		{#if children}
			{@render children()}
		{/if}
	</div>
</div>
