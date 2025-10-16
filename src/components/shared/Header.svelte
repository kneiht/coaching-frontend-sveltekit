<script lang="ts">
	import { fade } from 'svelte/transition';
	import { user } from '$stores/user.store';
	let scrollY = $state(0);
	let isMenuOpen = $state(false);

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	$effect(() => {
		const handleScroll = () => {
			scrollY = window.scrollY;
		};
		window.addEventListener('scroll', handleScroll);
		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});

	function closeMobileMenu() {
		isMenuOpen = false;
	}
</script>

<header
	class={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-base-100 shadow-md' : 'bg-transparent'}`}
>
	<div class="container mx-auto">
		<div class="navbar px-2 md:px-8">
			<!-- Logo -->
			<div class="navbar-start">
				<a href="/" class="flex items-center">
					<span
						class={`font-display text-2xl font-bold ${scrollY > 50 ? 'text-primary' : 'text-white'}`}
					>
						Chill<span class="text-accent">Teacher</span>
					</span>
				</a>
			</div>

			<!-- Desktop Navigation -->
			<div class="navbar-center hidden lg:flex">
				<ul class="menu menu-horizontal px-1 text-lg">
					<li>
						<a
							href="/#features"
							class={`${scrollY > 50 ? 'text-base-content hover:text-primary' : 'hover:text-accent text-white'}`}
							>Tính năng</a
						>
					</li>
					<li>
						<a
							href="/#tools"
							class={`${scrollY > 50 ? 'text-base-content hover:text-primary' : 'hover:text-accent text-white'}`}
							>Công cụ</a
						>
					</li>
					<li>
						<a
							href="/#pricing"
							class={`${scrollY > 50 ? 'text-base-content hover:text-primary' : 'hover:text-accent text-white'}`}
							>Bảng giá</a
						>
					</li>
					<li>
						<a
							href="/#faq"
							class={`${scrollY > 50 ? 'text-base-content hover:text-primary' : 'hover:text-accent text-white'}`}
							>FAQ</a
						>
					</li>
					<li>
						<a
							href="/#contact"
							class={`${scrollY > 50 ? 'text-base-content hover:text-primary' : 'hover:text-accent text-white'}`}
							>Liên hệ</a
						>
					</li>
				</ul>
			</div>

			<!-- Desktop Auth Buttons -->
			<div class="navbar-end hidden gap-2 lg:flex">
				{#if $user}
					<a href="/dashboard" class="btn btn-primary-with-outline">Trang quản lý</a>
					<a href="/logout" class="btn btn-error">Đăng xuất</a>
				{:else}
					<a href="/login" class="btn btn-primary-with-outline">Đăng nhập</a>
					<a href="/signup" class="btn btn-accent">Đăng ký ngay</a>
				{/if}
			</div>

			<!-- Mobile menu button -->
			<div class="navbar-end lg:hidden">
				<button onclick={toggleMenu} class="btn btn-ghost btn-circle" aria-label="Toggle menu">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class={`h-6 w-6 ${scrollY > 50 ? 'text-base-content' : 'text-white'}`}
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					</svg>
				</button>
			</div>
		</div>
	</div>

	<!-- Mobile Navigation -->
	{#if isMenuOpen}
		<div
			transition:fade={{ duration: 200 }}
			class="bg-primary fixed inset-0 z-40 flex flex-col lg:hidden"
		>
			<div class="flex items-center justify-between px-4 py-6">
				<span class="font-display text-2xl font-bold text-white">
					Chill<span class="text-accent">Teacher</span>
				</span>
				<button onclick={toggleMenu} class="btn btn-ghost btn-circle" aria-label="Close menu">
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
			<nav class="flex flex-1 flex-col justify-center space-y-4 px-4 text-center">
				<a
					href="/#features"
					onclick={closeMobileMenu}
					class="btn btn-ghost hover:text-accent text-xl text-white">Tính năng</a
				>
				<a
					href="/#tools"
					onclick={closeMobileMenu}
					class="btn btn-ghost hover:text-accent text-xl text-white">Công cụ</a
				>
				<a
					href="/#pricing"
					onclick={closeMobileMenu}
					class="btn btn-ghost hover:text-accent text-xl text-white">Bảng giá</a
				>
				<a
					href="/#faq"
					onclick={closeMobileMenu}
					class="btn btn-ghost hover:text-accent text-xl text-white">FAQ</a
				>
				<a
					href="/#contact"
					onclick={closeMobileMenu}
					class="btn btn-ghost hover:text-accent text-xl text-white">Liên hệ</a
				>
				{#if $user}
					<a
						href="/dashboard"
						onclick={closeMobileMenu}
						class="btn btn-primary-with-outline mx-auto">Trang quản lý</a
					>
					<a href="/logout" onclick={closeMobileMenu} class="btn btn-error mx-auto">Đăng xuất</a>
				{:else}
					<a href="/login" onclick={closeMobileMenu} class="btn btn-primary-with-outline mx-auto"
						>Đăng nhập</a
					>
					<a href="/signup" onclick={closeMobileMenu} class="btn btn-accent mx-auto">Đăng ký ngay</a
					>
				{/if}
			</nav>
		</div>
	{/if}
</header>
