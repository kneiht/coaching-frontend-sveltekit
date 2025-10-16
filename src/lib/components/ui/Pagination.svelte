<script lang="ts">
	interface Props {
		currentPage?: number;
		totalPages: number;
		size?: 'xs' | 'sm' | 'md' | 'lg';
		class?: string;
		onpagechange?: (page: number) => void;
	}

	let {
		currentPage = $bindable(1),
		totalPages,
		size = 'md',
		class: className = '',
		onpagechange
	}: Props = $props();

	const buttonClasses = $derived(() => {
		let base = 'join-item btn';
		if (size) base += ` btn-${size}`;
		return base;
	});

	function goToPage(page: number) {
		if (page >= 1 && page <= totalPages) {
			currentPage = page;
			onpagechange?.(page);
		}
	}

	const visiblePages = $derived(() => {
		const pages: (number | string)[] = [];
		const maxVisible = 7;

		if (totalPages <= maxVisible) {
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			pages.push(1);

			if (currentPage > 3) {
				pages.push('...');
			}

			const start = Math.max(2, currentPage - 1);
			const end = Math.min(totalPages - 1, currentPage + 1);

			for (let i = start; i <= end; i++) {
				pages.push(i);
			}

			if (currentPage < totalPages - 2) {
				pages.push('...');
			}

			pages.push(totalPages);
		}

		return pages;
	});
</script>

<div class="join {className}">
	<button
		class={buttonClasses()}
		disabled={currentPage === 1}
		onclick={() => goToPage(currentPage - 1)}
	>
		«
	</button>
	{#each visiblePages() as page (page)}
		{#if page === '...'}
			<button class={buttonClasses()} disabled>...</button>
		{:else}
			<button
				class={buttonClasses()}
				class:btn-active={currentPage === page}
				onclick={() => goToPage(page as number)}
			>
				{page}
			</button>
		{/if}
	{/each}
	<button
		class={buttonClasses()}
		disabled={currentPage === totalPages}
		onclick={() => goToPage(currentPage + 1)}
	>
		»
	</button>
</div>
