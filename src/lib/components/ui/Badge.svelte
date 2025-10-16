<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?:
			| 'primary'
			| 'secondary'
			| 'accent'
			| 'ghost'
			| 'neutral'
			| 'error'
			| 'success'
			| 'warning'
			| 'info';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		outline?: boolean;
		class?: string;
		children?: Snippet;
	}

	let {
		variant = 'neutral',
		size = 'md',
		outline = false,
		class: className = '',
		children
	}: Props = $props();

	const badgeClasses = $derived(() => {
		let base = 'badge';
		if (variant) base += ` badge-${variant}`;
		if (size) base += ` badge-${size}`;
		if (outline) base += ' badge-outline';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<span class={badgeClasses()}>
	{#if children}
		{@render children()}
	{/if}
</span>
