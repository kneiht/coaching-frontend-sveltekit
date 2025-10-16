<script lang="ts">
	import TableView from '$lib/components/shared/TableView.svelte';

	// Define the expected structure for the 'schools' prop using an interface
	interface School {
		id: number;
		name: string;
		principal: string;
		students: number;
		location: string;
	}

	interface Props {
		schools: School[];
	}
	// Use $props() to receive the 'schools' array, defaulting to an empty array
	let { schools }: Props = $props();

	// Handle school actions
	function viewDetails(school: School) {
		console.log('View details for school:', school.id);
	}

	function editSchool(school: School) {
		console.log('Edit school:', school.id);
	}

	const tableHeader = ['Name', 'Principal', 'Students', 'Location', 'Actions'];
	const zebra = true;
	const hover = true;
</script>

<!--
  SchoolTableView Component
  Displays a list of schools in a table layout.
  Props:
    - schools: Array of school objects to display.
-->
<TableView items={schools} {tableHeader} {zebra} {hover}>
	{#snippet tableBody(school: School)}
		<td>{school.name}</td>
		<td>{school.principal}</td>
		<td>{school.students}</td>
		<td>{school.location}</td>
		<td>
			<div class="flex space-x-2">
				<button class="btn btn-xs btn-primary" onclick={() => viewDetails(school)}>
					Details
				</button>
				<button class="btn btn-ghost btn-xs" onclick={() => editSchool(school)}> Edit </button>
			</div>
		</td>
	{/snippet}
</TableView>
