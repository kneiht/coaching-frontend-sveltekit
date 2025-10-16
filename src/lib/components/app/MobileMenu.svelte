<script lang="ts">
	import { fade, slide } from 'svelte/transition';
	import { writable } from 'svelte/store';

	let { navItems, onClose = () => {} } = $props();
	function handleMobileMenuClose() {
		onClose();
	}

	let expandedIndex = writable(-1);

	function toggleExpand(index: number) {
		expandedIndex.update((current) => (current === index ? -1 : index));
	}
</script>

<div
	transition:fade={{ duration: 200 }}
	class="fixed inset-0 z-50 flex flex-col bg-primary lg:hidden"
>
	<div class="flex items-center justify-between px-4 py-6">
		<span class="font-display text-2xl font-bold text-white">
			English<span class="text-accent">Coaching</span>
		</span>
		<button
			onclick={handleMobileMenuClose}
			class="btn btn-circle btn-ghost"
			aria-label="Close menu"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="h-6 w-6 text-white"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M6 18L18 6M6 6l12 12"
				/>
			</svg>
		</button>
	</div>
	<nav class="flex-cols flex flex-col space-y-4 px-4 text-center">
		{#each navItems as navItem, i (i)}
			<div class="flex flex-col gap-1">
				<button
					onclick={() => toggleExpand(i)}
					class="btn flex cursor-pointer items-center justify-between text-xl text-white btn-ghost select-none hover:text-accent"
				>
					<div class="flex items-center gap-3">
						{#if navItem.icon}
							<span class="text-xl">{navItem.icon}</span>
						{/if}
						<span>{navItem.name}</span>
					</div>
					{#if navItem.sidebarItems && navItem.sidebarItems.length > 0}
						<span
							class="text-xl transition-transform duration-200"
							style:transform={$expandedIndex === i ? 'rotate(90deg)' : 'rotate(0deg)'}
						>
							▶
						</span>
					{/if}
				</button>
				{#if navItem.sidebarItems && navItem.sidebarItems.length > 0}
					{#if $expandedIndex === i}
						<div
							class="ml-4 flex flex-col gap-3 border-t border-gray-200 pt-4"
							transition:slide={{ duration: 200 }}
						>
							{#each navItem.sidebarItems as sidebarItem, j (j)}
								<a
									href={sidebarItem.href}
									class="btn text-xl text-white btn-ghost hover:text-accent"
								>
									{#if sidebarItem.icon}
										<span class="text-xl">{sidebarItem.icon}</span>
									{/if}
									<span>{sidebarItem.label || sidebarItem.name}</span>
								</a>
							{/each}
						</div>
					{/if}
				{/if}
			</div>
		{/each}
	</nav>
</div>
