<script lang="ts">
	import CardView from '$lib/components/shared/CardView.svelte';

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
	let { students = [] }: { students: Student[] } = $props();

	// Handle student actions
	function viewDetails(student: Student) {
		console.log('View details for student:', student.id);
	}

	function editStudent(student: Student) {
		console.log('Edit student:', student.id);
	}
</script>

<!--
  StudentCardView Component
  Displays a list of students in a card layout.
  Props:
    - students: Array of student objects to display.
-->
<CardView items={students}>
	{#snippet cardBody(student: Student)}
		<h2 class="card-title text-lg font-semibold">{student.name}</h2>
		<p><span class="font-medium">ID:</span> {student.id}</p>
		<p><span class="font-medium">Grade:</span> {student.grade}</p>
		<p><span class="font-medium">Class:</span> {student.class}</p>
		<p><span class="font-medium">DOB:</span> {student.dob}</p>
		<p><span class="font-medium">Guardian:</span> {student.guardian}</p>

		<div class="mt-4 card-actions justify-end">
			<button class="btn btn-sm btn-primary" onclick={() => viewDetails(student)}> Details </button>
			<button class="btn btn-ghost btn-sm" onclick={() => editStudent(student)}> Edit </button>
		</div>
	{/snippet}
</CardView>
