<script lang="ts">
	import ManageView from '$lib/components/shared/ManageView.svelte';
	import StudentCardView from './StudentCardView.svelte';
	import StudentTableView from './StudentTableView.svelte';

	// Define the structure for a student
	interface Student {
		id: number;
		name: string;
		grade: number;
		class: string;
		dob: string;
		guardian: string;
	}

	// Placeholder data - replace with actual data fetching in a real application
	// This would typically come from a load function or an API call
	const students: Student[] = [
		{
			id: 201,
			name: 'Alex Johnson',
			grade: 10,
			class: '10A',
			dob: '2008-05-15',
			guardian: 'Sarah Johnson'
		},
		{
			id: 202,
			name: 'Maria Garcia',
			grade: 9,
			class: '9B',
			dob: '2009-02-20',
			guardian: 'Carlos Garcia'
		},
		{
			id: 203,
			name: 'David Smith',
			grade: 11,
			class: '11C',
			dob: '2007-11-10',
			guardian: 'Emily Smith'
		},
		{
			id: 204,
			name: 'Chloe Brown',
			grade: 10,
			class: '10A',
			dob: '2008-08-30',
			guardian: 'Michael Brown'
		}
	];
</script>

<!--
  Students Management Page
  Uses the generic ManageView component to display student data.
-->
<ManageView
	title="Manage Students"
	data={students}
	dataPropName="students"
	cardViewComponent={StudentCardView}
	tableViewComponent={StudentTableView}
/>
