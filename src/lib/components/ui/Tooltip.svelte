<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		text: string;
		position?: 'top' | 'bottom' | 'left' | 'right';
		variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
		open?: boolean;
		class?: string;
		children?: Snippet;
	}

	let {
		text,
		position = 'top',
		variant,
		open = false,
		class: className = '',
		children
	}: Props = $props();

	const tooltipClasses = $derived(() => {
		let base = 'tooltip';
		if (position) base += ` tooltip-${position}`;
		if (variant) base += ` tooltip-${variant}`;
		if (open) base += ' tooltip-open';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class={tooltipClasses()} data-tip={text}>
	{#if children}
		{@render children()}
	{/if}
</div>
