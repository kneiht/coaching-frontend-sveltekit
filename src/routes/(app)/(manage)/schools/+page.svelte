<script lang="ts">
	import ManageView from '$lib/components/shared/ManageView.svelte';
	import SchoolCardView from './SchoolCardView.svelte';
	import SchoolTableView from './SchoolTableView.svelte';

	// Placeholder data - replace with actual data fetching in a real application
	// This would typically come from a load function or an API call
	const schools = [
		{
			id: 1,
			name: 'Greenwood High',
			principal: 'Alice Smith',
			students: 850,
			location: 'Springfield'
		},
		{
			id: 2,
			name: 'Oak Valley Middle',
			principal: 'Bob Jones',
			students: 620,
			location: 'Rivertown'
		},
		{
			id: 3,
			name: 'Maple Elementary',
			principal: 'Carol White',
			students: 400,
			location: 'Hillside'
		}
	];
</script>

<!--
  Schools Management Page
  Uses the generic ManageView component to display school data.
-->
<ManageView
	title="Manage Schools"
	data={schools}
	dataPropName="schools"
	cardViewComponent={SchoolCardView}
	tableViewComponent={SchoolTableView}
/>
