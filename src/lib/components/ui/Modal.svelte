<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		open?: boolean;
		title?: string;
		class?: string;
		backdrop?: boolean;
		children?: Snippet;
		actions?: Snippet;
		onclose?: () => void;
	}

	let {
		open = $bindable(false),
		title,
		class: className = '',
		backdrop = true,
		children,
		actions,
		onclose
	}: Props = $props();

	function handleClose() {
		open = false;
		onclose?.();
	}

	function handleBackdropClick(e: MouseEvent) {
		if (backdrop && e.target === e.currentTarget) {
			handleClose();
		}
	}
</script>

<dialog class="modal" class:modal-open={open} onclick={handleBackdropClick}>
	<div class="modal-box {className}">
		{#if title}
			<h3 class="mb-4 text-lg font-bold">{title}</h3>
		{/if}
		{#if children}
			<div class="py-4">
				{@render children()}
			</div>
		{/if}
		{#if actions}
			<div class="modal-action">
				{@render actions()}
			</div>
		{/if}
	</div>
	{#if backdrop}
		<div class="modal-backdrop" onclick={handleClose}></div>
	{/if}
</dialog>
