<script lang="ts">
	import TableView from '$lib/components/shared/TableView.svelte';

	// Define the structure for a student
	interface Student {
		id: number;
		name: string;
		grade: number;
		class: string;
		dob: string;
		guardian: string;
	}

	// Use $props() to receive the 'students' array, defaulting to an empty array
	let { students }: { students: Student[] } = $props();

	// Handle student actions
	function viewDetails(student: Student) {
		console.log('View details for student:', student.id);
	}

	function editStudent(student: Student) {
		console.log('Edit student:', student.id);
	}

	const tableHeader = ['ID', 'Name', 'Grade', 'Class', 'Date of Birth', 'Guardian', 'Actions'];
	const zebra = true;
	const hover = true;
</script>

<!--
  StudentTableView Component
  Displays a list of students in a table layout.
  Props:
    - students: Array of student objects to display.
-->
<TableView items={students} {tableHeader} {zebra} {hover}>
	{#snippet tableBody(student: Student)}
		<td>{student.id}</td>
		<td>{student.name}</td>
		<td>{student.grade}</td>
		<td>{student.class}</td>
		<td>{student.dob}</td>
		<td>{student.guardian}</td>
		<td>
			<div class="flex space-x-2">
				<button class="btn btn-xs btn-primary" onclick={() => viewDetails(student)}>
					Details
				</button>
				<button class="btn btn-ghost btn-xs" onclick={() => editStudent(student)}> Edit </button>
			</div>
		</td>
	{/snippet}
</TableView>
