<script lang="ts">
	import type { Component } from 'svelte';
	// Define the props for the ManageView component
	interface Props {
		title: string; // The title to display for the management page
		cardViewComponent: Component<any>; // The Svelte component for the card view
		tableViewComponent: Component<any>; // The Svelte component for the table view
		data: any[]; // The array of data items to display
		dataPropName?: string; // Optional: The name of the prop the view components expect for the data (defaults to the singular form of the title)
	}

	// Use $props() to receive the component properties
	let { title, cardViewComponent, tableViewComponent, data, dataPropName }: Props = $props();

	// Determine the prop name for the data if not explicitly provided
	// Simple pluralization removal (e.g., "Schools" -> "schools")
	const resolvedDataPropName = dataPropName || title.toLowerCase().replace(/s$/, '');

	// State to manage the current view mode ('card' or 'table') using Svelte 5 $state
	let viewMode = $state<'card' | 'table'>('card');

	/**
	 * Sets the view mode to 'card'.
	 */
	function setCardView() {
		viewMode = 'card';
	}

	/**
	 * Sets the view mode to 'table'.
	 */
	function setTableView() {
		viewMode = 'table';
	}
</script>

<!--
  ManageView Component
  Provides a generic layout for management pages with card/table view toggling.
  Props:
    - title: The title of the management section (e.g., "Manage Schools").
    - cardViewComponent: The component to render for the card view.
    - tableViewComponent: The component to render for the table view.
    - data: The array of data to pass to the view components.
    - dataPropName: (Optional) The name of the prop the view components expect for the data.
-->
<div class="space-y-5">
	<div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
		<h2>{title}</h2>
		<div class="flex items-center space-x-2">
			<span>View:</span>
			<button
				class="btn btn-sm btn-ghost {viewMode === 'card' ? 'btn-active' : ''}"
				onclick={setCardView}>Card</button
			>
			<button
				class="btn btn-sm btn-ghost {viewMode === 'table' ? 'btn-active' : ''}"
				onclick={setTableView}>Table</button
			>
			<!-- TODO: Add Create/Add New button here -->
		</div>
	</div>

	{#if viewMode === 'card'}
		<!-- Render Card View Component -->
		{@const Component = cardViewComponent}
		<Component {...{ [resolvedDataPropName]: data }} />
	{:else}
		<!-- Render Table View Component -->
		{@const Component = tableViewComponent}

		<Component {...{ [resolvedDataPropName]: data }} />
	{/if}
</div>
