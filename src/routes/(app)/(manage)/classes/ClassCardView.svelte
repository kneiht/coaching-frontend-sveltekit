<script lang="ts">
	import CardView from '$lib/components/shared/CardView.svelte';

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
	function viewDetails(cls: Class) {
		console.log('View roster for class:', cls.id);
	}

	function editClass(cls: Class) {
		console.log('Edit class:', cls.id);
	}
</script>

<!--
  ClassCardView Component
  Displays a list of classes in a card layout.
  Props:
    - classes: Array of class objects to display.
-->
<CardView items={classes}>
	{#snippet cardBody(cls: Class)}
		<h2 class="card-title text-lg font-semibold">{cls.name}</h2>
		<p><span class="font-medium">Teacher:</span> {cls.teacher}</p>
		<p><span class="font-medium">Students:</span> {cls.students}</p>
		<p><span class="font-medium">Room:</span> {cls.room}</p>

		<div class="mt-4 card-actions justify-end">
			<button class="btn btn-sm btn-primary" onclick={() => viewDetails(cls)}> Details </button>
			<button class="btn btn-ghost btn-sm" onclick={() => editClass(cls)}> Edit </button>
		</div>
	{/snippet}
</CardView>
