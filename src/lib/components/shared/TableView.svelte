<script lang="ts">
	/**
	 * Generic TableView Component
	 *
	 * A reusable component for displaying items in a table layout.
	 * This component provides the table structure and styling,
	 * but allows the header and row content to be customized via slots or a rowBody render snippet.
	 *
	 * Props:
	 * - items: Array of items to display
	 * - zebra: Whether to use zebra striping
	 * - hover: Whether to highlight rows on hover
	 * - idField: The field to use as the unique identifier for each item
	 * - rowBody: A render snippet/function to render the content of each row
	 *
	 * Slots:
	 * - header: The content for the table header row
	 */

	// Props definition
	interface Props {
		items: any[];
		tableHeader: string[];
		tableBody: any;
		zebra?: boolean;
		hover?: boolean;
	}

	// Use $props() to receive props
	let { items = [], tableHeader, tableBody, zebra = false, hover = false }: Props = $props();
</script>

<div class="overflow-x-auto rounded-lg bg-base-100 shadow">
	<table class="table w-full {zebra ? 'table-zebra' : ''}">
		<!-- Table header -->
		<thead>
			<tr>
				{#each tableHeader as header, i (i)}
					<th>{header}</th>
				{/each}
			</tr>
		</thead>

		<!-- Table body -->
		<tbody>
			{#each items as item, i (i)}
				<tr class={hover ? 'hover' : ''}>
					{@render tableBody(item)}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
