<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'normal' | 'bordered' | 'compact' | 'side';
		shadow?: boolean | 'sm' | 'md' | 'lg' | 'xl';
		glass?: boolean;
		class?: string;
		title?: string;
		children?: Snippet;
		actions?: Snippet;
		image?: Snippet;
	}

	let {
		variant = 'normal',
		shadow = true,
		glass = false,
		class: className = '',
		title,
		children,
		actions,
		image
	}: Props = $props();

	const cardClasses = $derived(() => {
		let base = 'card bg-base-100';
		if (variant === 'bordered') base += ' card-bordered';
		if (variant === 'compact') base += ' card-compact';
		if (variant === 'side') base += ' card-side';
		if (shadow === true) base += ' shadow-xl';
		else if (shadow) base += ` shadow-${shadow}`;
		if (glass) base += ' glass';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class={cardClasses()}>
	{#if image}
		<figure>
			{@render image()}
		</figure>
	{/if}
	<div class="card-body">
		{#if title}
			<h2 class="card-title">{title}</h2>
		{/if}
		{#if children}
			{@render children()}
		{/if}
		{#if actions}
			<div class="card-actions justify-end">
				{@render actions()}
			</div>
		{/if}
	</div>
</div>
