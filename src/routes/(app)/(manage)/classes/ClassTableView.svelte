<script lang="ts">
	import TableView from '$lib/components/shared/TableView.svelte';

	// Define the expected structure for the 'classes' prop using an interface
	interface Class {
		id: number;
		name: string;
		teacher: string;
		students: number;
		room: string;
	}

	interface Props {
		classes: Class[];
	}
	// Use $props() to receive the 'classes' array, defaulting to an empty array
	let { classes }: Props = $props();

	// Handle class actions
	function viewRoster(cls: Class) {
		console.log('View roster for class:', cls.id);
	}

	function editClass(cls: Class) {
		console.log('Edit class:', cls.id);
	}

	const tableHeader = ['Class Name', 'Teacher', 'Students', 'Room', 'Actions'];
	const zebra = true;
	const hover = true;
</script>

<!--
  ClassTableView Component
  Displays a list of classes in a table layout.
  Props:
    - classes: Array of class objects to display.
-->
<TableView items={classes} {tableHeader} {zebra} {hover}>
	{#snippet tableBody(cls: Class)}
		<td>{cls.name}</td>
		<td>{cls.teacher}</td>
		<td>{cls.students}</td>
		<td>{cls.room}</td>
		<td>
			<div class="flex space-x-2">
				<button class="btn btn-xs btn-primary" onclick={() => viewRoster(cls)}> Roster </button>
				<button class="btn btn-ghost btn-xs" onclick={() => editClass(cls)}> Edit </button>
			</div>
		</td>
	{/snippet}
</TableView>
