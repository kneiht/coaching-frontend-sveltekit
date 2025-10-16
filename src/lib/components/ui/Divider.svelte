<script lang="ts">
	interface Props {
		text?: string;
		horizontal?: boolean;
		vertical?: boolean;
		class?: string;
	}

	let { text = '', horizontal = true, vertical = false, class: className = '' }: Props = $props();

	const dividerClasses = $derived(() => {
		let base = 'divider';
		if (vertical) base += ' divider-vertical';
		else if (horizontal) base += ' divider-horizontal';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

{#if text}
	<div class={dividerClasses()}>{text}</div>
{:else}
	<div class={dividerClasses()}></div>
{/if}
