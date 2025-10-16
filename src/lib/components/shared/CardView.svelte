<script lang="ts">
	/**
	 * Generic CardView Component
	 *
	 * A reusable component for displaying items in a card layout.
	 * This component provides the card container and styling,
	 * but allows the content to be customized via slots.
	 *
	 * Props:
	 * - items: Array of items to display
	 * - idField: The field to use as the unique identifier for each item
	 *
	 * Slots:
	 * - default: The content to display for each item
	 *   (receives the current item as a slot prop)
	 */

	// Props definition
	interface Props {
		items: any[];
		cardBody: any;
	}

	// Use $props() to receive props
	let { items = [], cardBody }: Props = $props();
</script>

<div class="grid grid-cols-1 gap-4 overflow-visible sm:grid-cols-2 lg:grid-cols-3">
	{#each items as item, i (i)}
		<div class="card bg-base-100 shadow-sm transition-shadow duration-300 hover:shadow-xl">
			<div class="card-body">
				{@render cardBody(item)}
			</div>
		</div>
	{/each}
</div>
