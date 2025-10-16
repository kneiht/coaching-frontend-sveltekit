<script lang="ts">
	import AppFooter from '$components/app/AppFooter.svelte';
	import AppHeader from '$components/app/AppHeader.svelte';
	import AppSidebar from '$components/app/AppSidebar.svelte';
	import MobileMenu from '$components/app/MobileMenu.svelte';
	let { children } = $props();

	const sidebarItems = [
		{ name: 'Dashboard', href: '/dashboard', icon: '🏠' },
		{ name: 'Schools', href: '/schools', icon: '🏫' },
		{ name: 'Classes', href: '/classes', icon: '📚' },
		{ name: 'Students', href: '/students', icon: '👨‍🎓' },
		{ name: 'Finance', href: '/finance', icon: '💰' }
	];

	const navItems = [
		{ name: 'Dashboard', href: '/dashboard', sidebarItems },
		{ name: 'CRM', href: '/dashboard/', sidebarItems }, // Assuming CRM is under dashboard
		{ name: 'Công cụ', href: '/dashboard', sidebarItems },
		{ name: 'Bài giảng', href: '/dashboard', sidebarItems },
		{ name: 'Worksheets', href: '/dashboard', sidebarItems },
		{ name: 'Flashcards', href: '/dashboard', sidebarItems },
		{ name: 'Games', href: '/dashboard', sidebarItems }
	];

	let isMobileMenuOpen = $state(false);
	function openMobileMenu() {
		isMobileMenuOpen = true;
	}
	function closeMobileMenu() {
		isMobileMenuOpen = false;
	}

	// Set body to overflow-hidden
	$effect(() => {
		document.body.classList.add('overflow-hidden');
	});
</script>

<div class="bg-base-300 text-base-content relative flex min-h-screen flex-col">
	{#if isMobileMenuOpen}
		<MobileMenu {navItems} onClose={closeMobileMenu} />
	{/if}

	<AppHeader items={navItems} onHamburgerClick={openMobileMenu} />
	<div class="flex min-h-0 flex-1 pl-2">
		<!-- Ensure Sidebar is visible on large screens -->
		<AppSidebar items={sidebarItems} />
		<!-- Main content area -->
		<main class="sticky top-16 h-[calc(100vh-4.5rem)] min-h-0 flex-1 overflow-auto px-4 pb-10 pt-5">
			{@render children?.()}
		</main>
	</div>
</div>
