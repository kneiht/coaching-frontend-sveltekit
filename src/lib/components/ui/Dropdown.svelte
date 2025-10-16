<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		position?:
			| 'top'
			| 'bottom'
			| 'left'
			| 'right'
			| 'top-start'
			| 'top-end'
			| 'bottom-start'
			| 'bottom-end';
		hover?: boolean;
		class?: string;
		trigger?: Snippet;
		children?: Snippet;
	}

	let {
		position = 'bottom',
		hover = false,
		class: className = '',
		trigger,
		children
	}: Props = $props();

	const dropdownClasses = $derived(() => {
		let base = 'dropdown';
		if (position) base += ` dropdown-${position}`;
		if (hover) base += ' dropdown-hover';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class={dropdownClasses()}>
	<div tabindex="0" role="button" class="m-1">
		{#if trigger}
			{@render trigger()}
		{/if}
	</div>
	<ul tabindex="0" class="dropdown-content menu z-[1] w-52 rounded-box bg-base-100 p-2 shadow">
		{#if children}
			{@render children()}
		{/if}
	</ul>
</div>
