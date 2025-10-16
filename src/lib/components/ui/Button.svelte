<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?:
			| 'primary'
			| 'secondary'
			| 'accent'
			| 'ghost'
			| 'link'
			| 'neutral'
			| 'error'
			| 'success'
			| 'warning'
			| 'info';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		outline?: boolean;
		wide?: boolean;
		block?: boolean;
		circle?: boolean;
		square?: boolean;
		disabled?: boolean;
		loading?: boolean;
		type?: 'button' | 'submit' | 'reset';
		class?: string;
		onclick?: (e: MouseEvent) => void;
		children?: Snippet;
		icon?: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		outline = false,
		wide = false,
		block = false,
		circle = false,
		square = false,
		disabled = false,
		loading = false,
		type = 'button',
		class: className = '',
		onclick,
		children,
		icon
	}: Props = $props();

	const classes = $derived(() => {
		let base = 'btn';
		if (variant) base += ` btn-${variant}`;
		if (size) base += ` btn-${size}`;
		if (outline) base += ' btn-outline';
		if (wide) base += ' btn-wide';
		if (block) base += ' btn-block';
		if (circle) base += ' btn-circle';
		if (square) base += ' btn-square';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<button {type} class={classes()} {disabled} {onclick}>
	{#if loading}
		<span class="loading loading-spinner"></span>
	{/if}
	{#if icon}
		{@render icon()}
	{/if}
	{#if children}
		{@render children()}
	{/if}
</button>
