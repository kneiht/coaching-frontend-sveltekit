<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		open?: boolean;
		position?: 'left' | 'right';
		class?: string;
		children?: Snippet;
		onclose?: () => void;
	}

	let {
		open = $bindable(false),
		position = 'right',
		class: className = '',
		children,
		onclose
	}: Props = $props();

	function handleClose() {
		open = false;
		onclose?.();
	}
</script>

<div class="drawer {position === 'right' ? 'drawer-end' : ''}" class:drawer-open={open}>
	<input type="checkbox" class="drawer-toggle" bind:checked={open} />
	<div class="drawer-side z-50">
		<label class="drawer-overlay" onclick={handleClose}></label>
		<div class="menu min-h-full w-80 bg-base-100 p-4 text-base-content {className}">
			{#if children}
				{@render children()}
			{/if}
		</div>
	</div>
</div>
