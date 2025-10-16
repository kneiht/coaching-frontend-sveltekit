<script lang="ts">
	import { Bell, UserCircle, Sun, Moon, Menu } from '@lucide/svelte';
	import { theme, setTheme } from '$lib/stores/theme.store';
	import type { Theme } from '$lib/stores/theme.store';
	import { onMount } from 'svelte';

	// Grab props the Svelte 5 way with default value
	let { items, onHamburgerClick = () => {} } = $props();

	// Placeholder for user data and notification status
	let user = {
		name: 'Giáo viên',
		avatarUrl: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Teacher'
	};
	let notificationCount = 3; // Replace with actual notification count logic

	let currentTheme: Theme = $state('light');

	onMount(() => {
		theme.subscribe((value) => {
			currentTheme = value;
			document.documentElement.setAttribute('data-theme', value);
		});
	});

	// Theme handling
	function toggleTheme() {
		const newTheme = currentTheme === 'light' ? 'dark' : 'light';
		setTheme(newTheme);
	}

	// Hamburger menu toggle
	function handleHamburgerClick() {
		onHamburgerClick();
	}
</script>

<header
	class="sticky top-0 z-40 w-full border-b border-base-200 bg-base-100 shadow-sm backdrop-blur-md"
>
	<div class="spx-4 px-4">
		<div class="flex h-14 items-center justify-between">
			<!-- Logo -->
			<a href="/dashboard" class="flex items-center">
				<span class="font-display text-2xl font-bold tracking-tight text-primary-500">
					English<span class="text-accent-500">Teacher</span>
				</span>
			</a>

			<!-- Desktop Navigation -->
			<nav class="hidden items-center space-x-2 text-nowrap lg:flex">
				{#each items as item (item.name)}
					<a href={item.href} class="btn px-3 text-base text-base-content btn-ghost">
						{item.name}
					</a>
				{/each}
			</nav>

			<!-- Right side icons & Profile -->
			<div class="flex items-center space-x-2">
				<!-- Notification bell -->
				<div class="dropdown dropdown-end">
					<button class="btn relative btn-circle btn-ghost" aria-label="Notifications">
						<Bell class="h-6 w-6 text-gray-600" />
						{#if notificationCount > 0}
							<span class="absolute -top-1 -right-1 badge badge-xs badge-error"
								>{notificationCount}</span
							>
						{/if}
					</button>
					<button
						tabindex="0"
						class="dropdown-content menu z-[1] mt-3 w-72 rounded-box bg-base-100 p-2 shadow-xl"
					>
						<div class="border-b border-base-200 p-2 font-medium">Notifications</div>
						<div class="p-4 text-center text-sm text-gray-500">
							{#if notificationCount > 0}
								You have {notificationCount} unread notifications
							{:else}
								No new notifications
							{/if}
						</div>
					</button>
				</div>

				<!-- Theme Switcher -->
				<button class="btn btn-circle btn-ghost" aria-label="Toggle theme" onclick={toggleTheme}>
					{#if currentTheme === 'light'}
						<Sun class="h-5 w-5 text-yellow-500" />
					{:else}
						<Moon class="h-5 w-5 text-indigo-400" />
					{/if}
				</button>

				<!-- Profile Menu -->
				<div class="dropdown dropdown-end">
					<button tabindex="0" class="online btn avatar btn-circle btn-ghost">
						{#if user.avatarUrl}
							<img
								src={user.avatarUrl}
								alt="User Avatar"
								class="h-9 w-9 rounded-full object-cover"
							/>
						{:else}
							<UserCircle class="h-9 w-9" />
						{/if}
					</button>
					<ul
						tabindex="-1"
						class="dropdown-content menu mt-3 w-52 rounded-box border border-base-200 bg-base-100 p-2 shadow-xl"
					>
						<li><a href="/profile" class="flex items-center gap-2"><span>{user.name}</span></a></li>
						<li><a href="/settings" class="flex items-center gap-2"><span>Settings</span></a></li>
						<li>
							<a href="/logout" class="flex items-center gap-2 text-error"><span>Logout</span></a>
						</li>
					</ul>
				</div>

				<!-- Sidebar (mobile) menu button -->
				<button
					onclick={handleHamburgerClick}
					class="btn btn-circle btn-ghost lg:hidden"
					aria-label="Open sidebar"
				>
					<Menu class="h-6 w-6" />
				</button>
			</div>
		</div>
	</div>
</header>
