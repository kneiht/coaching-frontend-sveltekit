<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';

	interface Column<T> {
		key: keyof T;
		title: string;
		width?: string;
		render?: (value: any, row: T) => Snippet;
	}

	interface Props<T> {
		data: T[];
		columns: Column<T>[];
		zebra?: boolean;
		pinRows?: boolean;
		pinCols?: boolean;
		size?: 'xs' | 'sm' | 'md' | 'lg';
		class?: string;
		hoverable?: boolean;
		loading?: boolean;
	}

	let {
		data,
		columns,
		zebra = false,
		pinRows = false,
		pinCols = false,
		size = 'md',
		class: className = '',
		hoverable = true,
		loading = false
	}: Props<T> = $props();

	const tableClasses = $derived(() => {
		let base = 'table';
		if (zebra) base += ' table-zebra';
		if (pinRows) base += ' table-pin-rows';
		if (pinCols) base += ' table-pin-cols';
		if (size) base += ` table-${size}`;
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class="overflow-x-auto">
	<table class={tableClasses()}>
		<thead>
			<tr>
				{#each columns as column (column.key)}
					<th style={column.width ? `width: ${column.width}` : ''}>{column.title}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#if loading}
				<tr>
					<td colspan={columns.length} class="py-8 text-center">
						<span class="loading loading-lg loading-spinner"></span>
					</td>
				</tr>
			{:else if data.length === 0}
				<tr>
					<td colspan={columns.length} class="py-8 text-center text-base-content/50">
						No data available
					</td>
				</tr>
			{:else}
				{#each data as row, i (i)}
					<tr class:hover={hoverable}>
						{#each columns as column (column.key)}
							<td>
								{#if column.render}
									{@render column.render(row[column.key], row)}
								{:else}
									{row[column.key]}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>
