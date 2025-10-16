<script lang="ts">
	// Import necessary icons if needed, e.g., from heroicons
	// import { UsersIcon, AcademicCapIcon, CurrencyDollarIcon, CalendarIcon } from '@heroicons/svelte';

	// Placeholder data - replace with actual data fetching logic
	const stats = {
		totalStudents: 1250,
		totalClasses: 45,
		upcomingEvents: 3,
		monthlyRevenue: 15200
	};

	const recentActivities = [
		{ id: 1, description: 'New student enrolled: Alex Johnson', time: '2 hours ago' },
		{ id: 2, description: 'Class schedule updated for Grade 10', time: '5 hours ago' },
		{ id: 3, description: 'Invoice #INV-0123 paid', time: '1 day ago' },
		{ id: 4, description: 'New school event added: Science Fair', time: '2 days ago' }
	];

	const quickLinks = [
		{ name: 'Manage Students', href: '/students', icon: 'users' }, // Placeholder icon names
		{ name: 'Manage Classes', href: '/classes', icon: 'academic-cap' },
		{ name: 'Finance Overview', href: '/finance', icon: 'currency-dollar' }
	];
</script>

<div class="space-y-6 p-4">
	<h1 class="text-xl font-bold text-base-content">Dashboard</h1>

	<!-- Stats Section -->
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<!-- Total Students Stat -->
		<div class="stat rounded-lg bg-base-100 shadow">
			<div class="stat-figure text-primary">
				<!-- Replace with actual icon -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block h-8 w-8 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
					></path></svg
				>
			</div>
			<div class="stat-title">Total Students</div>
			<div class="stat-value text-primary">{stats.totalStudents}</div>
			<div class="stat-desc">↗︎ 45 (7%)</div>
			<!-- Example change -->
		</div>

		<!-- Total Classes Stat -->
		<div class="stat rounded-lg bg-base-100 shadow">
			<div class="stat-figure text-secondary">
				<!-- Replace with actual icon -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block h-8 w-8 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
					></path></svg
				>
			</div>
			<div class="stat-title">Total Classes</div>
			<div class="stat-value text-secondary">{stats.totalClasses}</div>
			<div class="stat-desc">↗︎ 2 (5%)</div>
			<!-- Example change -->
		</div>

		<!-- Upcoming Events Stat -->
		<div class="stat rounded-lg bg-base-100 shadow">
			<div class="stat-figure text-accent">
				<!-- Replace with actual icon -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block h-8 w-8 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
					></path></svg
				>
			</div>
			<div class="stat-title">Upcoming Events</div>
			<div class="stat-value text-accent">{stats.upcomingEvents}</div>
			<div class="stat-desc">This week</div>
		</div>

		<!-- Monthly Revenue Stat -->
		<div class="stat rounded-lg bg-base-100 shadow">
			<div class="stat-figure text-info">
				<!-- Replace with actual icon -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block h-8 w-8 stroke-current"
					><path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0c1.657 0 3-.895 3-2s-1.343-2-3-2m0 8c-1.11 0-2.08-.402-2.599-1M12 16v-1m0-8v-1m0 4h.01M12 12h.01M12 10h.01M12 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					></path></svg
				>
			</div>
			<div class="stat-title">Monthly Revenue</div>
			<div class="stat-value text-info">${stats.monthlyRevenue.toLocaleString()}</div>
			<div class="stat-desc">↘︎ 5% (last month)</div>
			<!-- Example change -->
		</div>
	</div>

	<!-- Main Content Area -->
	<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
		<!-- Recent Activities -->
		<div class="card bg-base-100 shadow-lg lg:col-span-2">
			<div class="card-body">
				<h2 class="card-title">Recent Activities</h2>
				<div class="overflow-x-auto">
					<table class="table w-full">
						<tbody>
							{#each recentActivities as activity (activity.id)}
								<tr>
									<td>{activity.description}</td>
									<td class="text-right text-sm text-base-content/70">{activity.time}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>

		<!-- Quick Links -->
		<div class="card bg-base-100 shadow-lg">
			<div class="card-body">
				<h2 class="card-title">Quick Links</h2>
				<div class="space-y-2">
					{#each quickLinks as link (link.name)}
						<a href={link.href} class="btn w-full justify-start btn-ghost">
							<!-- Add icon here based on link.icon -->
							<span class="ml-2">{link.name}</span>
						</a>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>
