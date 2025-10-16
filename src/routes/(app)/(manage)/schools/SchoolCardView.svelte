<script lang="ts">
	import CardView from '$lib/components/shared/CardView.svelte';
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
</script>

<!--
  SchoolCardView Component
  Displays a list of schools in a card layout.
  Props:
    - schools: Array of school objects to display.
-->
<CardView items={schools}>
	{#snippet cardBody(school: School)}
		<h2 class="card-title text-lg font-semibold">{school.name}</h2>
		<p><span class="font-medium">Principal:</span> {school.principal}</p>
		<p><span class="font-medium">Students:</span> {school.students}</p>
		<p><span class="font-medium">Location:</span> {school.location}</p>

		<div class="mt-4 card-actions justify-end">
			<button class="btn btn-sm btn-primary" onclick={() => viewDetails(school)}> Details </button>
			<button class="btn btn-ghost btn-sm" onclick={() => editSchool(school)}> Edit </button>
		</div>
	{/snippet}
</CardView>
