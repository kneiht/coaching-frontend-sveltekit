<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Tab {
		key: string;
		label: string;
		content: Snippet;
		disabled?: boolean;
	}

	interface Props {
		tabs: Tab[];
		activeKey?: string;
		variant?: 'bordered' | 'lifted' | 'boxed';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		class?: string;
	}

	let {
		tabs,
		activeKey = $bindable(tabs[0]?.key || ''),
		variant = 'lifted',
		size = 'md',
		class: className = ''
	}: Props = $props();

	const tabsClasses = $derived(() => {
		let base = 'tabs';
		if (variant) base += ` tabs-${variant}`;
		if (size) base += ` tabs-${size}`;
		if (className) base += ` ${className}`;
		return base;
	});

	const activeTab = $derived(tabs.find((tab) => tab.key === activeKey));
</script>

<div>
	<div class={tabsClasses()} role="tablist">
		{#each tabs as tab (tab.key)}
			<button
				role="tab"
				class="tab"
				class:tab-active={activeKey === tab.key}
				disabled={tab.disabled}
				onclick={() => !tab.disabled && (activeKey = tab.key)}
			>
				{tab.label}
			</button>
		{/each}
	</div>
	<div class="p-4">
		{#if activeTab?.content}
			{@render activeTab.content()}
		{/if}
	</div>
</div>
