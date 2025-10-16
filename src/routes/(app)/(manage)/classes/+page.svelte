<script lang="ts">
	import ManageView from '$lib/components/shared/ManageView.svelte';
	import ClassCardView from './ClassCardView.svelte';
	import ClassTableView from './ClassTableView.svelte';

	// Placeholder data - replace with actual data fetching in a real application
	// This would typically come from a load function or an API call
	const classes = [
		{ id: 101, name: 'Mathematics 10A', teacher: 'Mr. Davis', students: 30, room: '201' },
		{ id: 102, name: 'English Literature 9B', teacher: 'Ms. Evans', students: 28, room: '105' },
		{ id: 103, name: 'Physics 11', teacher: 'Dr. Green', students: 25, room: 'Lab 3' },
		{ id: 104, name: 'History 10', teacher: 'Mr. Harris', students: 32, room: '208' }
	];
</script>

<!--
  Classes Management Page
  Uses the generic ManageView component to display class data.
-->
<ManageView
	title="Manage Classes"
	data={classes}
	dataPropName="classes"
	cardViewComponent={ClassCardView}
	tableViewComponent={ClassTableView}
/>
