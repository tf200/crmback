<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import TrendingUp from 'lucide-svelte/icons/trending-up';
	import Users from 'lucide-svelte/icons/users';
	import CreditCard from 'lucide-svelte/icons/credit-card';
	import Activity from 'lucide-svelte/icons/activity';
	import ArrowUpRight from 'lucide-svelte/icons/arrow-up-right';
	import ArrowDownRight from 'lucide-svelte/icons/arrow-down-right';
	import Bell from 'lucide-svelte/icons/bell';
	import Search from 'lucide-svelte/icons/search';

	const metrics = [
		{
			title: m.dashboard_metric_revenue,
			value: '$45,231.89',
			change: '+20.1%',
			trend: 'up',
			icon: TrendingUp
		},
		{
			title: m.dashboard_metric_active_users,
			value: '+2350',
			change: '+180.1%',
			trend: 'up',
			icon: Users
		},
		{
			title: m.dashboard_metric_new_deals,
			value: '12,234',
			change: '+19%',
			trend: 'up',
			icon: CreditCard
		},
		{
			title: m.dashboard_metric_conversion,
			value: '573',
			change: '-201',
			trend: 'down',
			icon: Activity
		}
	];

	const recentActivity = [
		{
			user: 'Olivia Martin',
			email: 'olivia.martin@email.com',
			amount: '+$1,999.00',
			time: 'Just now'
		},
		{ user: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00', time: '5m ago' },
		{
			user: 'Isabella Nguyen',
			email: 'isabella.nguyen@email.com',
			amount: '+$299.00',
			time: '1h ago'
		},
		{ user: 'William Kim', email: 'will@email.com', amount: '+$99.00', time: '2h ago' },
		{ user: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00', time: '3h ago' }
	];
</script>

<svelte:head>
	<title>{m.dashboard_title()} - {m.app_name()}</title>
</svelte:head>

<!-- Top Header Area -->
<header class="mb-8 flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
	<div>
		<h1 class="text-4xl font-extrabold tracking-tight text-content">
			{m.dashboard_title()}
		</h1>
		<p class="mt-1 font-medium text-content-muted">
			{m.dashboard_welcome({ name: 'Taha' })}
		</p>
	</div>

	<div class="flex items-center gap-4">
		<!-- Search -->
		<div class="group relative hidden sm:block">
			<div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
				<Search
					size={18}
					class="text-content-soft transition-colors group-focus-within:text-brand"
				/>
			</div>
			<input
				type="text"
				placeholder="Search..."
				class="w-64 rounded-2xl border border-border-subtle bg-surface py-2.5 pr-4 pl-10 text-sm text-content shadow-glass backdrop-blur-2xl transition-all placeholder:text-content-soft focus:ring-2 focus:ring-brand/40 focus:outline-none"
			/>
		</div>

		<!-- Notifications -->
		<button
			class="relative rounded-2xl border border-border-subtle bg-surface p-2.5 text-content-muted shadow-glass backdrop-blur-2xl transition-all hover:bg-surface-strong"
		>
			<Bell size={20} strokeWidth={2} />
			<span
				class="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#FF3B30] shadow-[0_0_8px_rgba(255,59,48,0.8)]"
			></span>
		</button>

		<!-- Profile -->
		<button
			class="flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface p-1.5 pr-4 shadow-glass backdrop-blur-2xl transition-all hover:bg-surface-strong"
		>
			<div
				class="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800"
			>
				<img
					src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
					alt="User avatar"
					class="h-full w-full object-cover"
				/>
			</div>
			<span class="text-sm font-semibold tracking-tight">Taha</span>
		</button>
	</div>
</header>

<!-- Metrics Grid -->
<div class="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
	{#each metrics as metric (metric.title)}
		<div
			class="group relative flex flex-col overflow-hidden rounded-[2rem] border border-border-subtle bg-surface p-6 shadow-glass backdrop-blur-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-glass-strong"
		>
			<!-- Decorative glow -->
			<div
				class="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#FF3B30]/10 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
			></div>

			<div class="mb-4 flex items-center justify-between">
				<h3 class="text-sm font-semibold text-content-muted">
					{metric.title()}
				</h3>
				<div class="rounded-xl bg-surface-soft p-2 text-content-muted">
					<metric.icon size={18} strokeWidth={2.5} />
				</div>
			</div>

			<div class="mt-auto">
				<div class="mb-2 text-3xl font-black tracking-tight text-content">
					{metric.value}
				</div>
				<div
					class="flex items-center gap-1.5 text-sm font-medium {metric.trend === 'up'
						? 'text-emerald-600 dark:text-emerald-400'
						: 'text-red-600 dark:text-red-400'}"
				>
					{#if metric.trend === 'up'}
						<ArrowUpRight size={16} strokeWidth={2.5} />
					{:else}
						<ArrowDownRight size={16} strokeWidth={2.5} />
					{/if}
					<span>{metric.change}</span>
					<span class="ml-1 font-normal text-content-soft">vs last month</span>
				</div>
			</div>
		</div>
	{/each}
</div>

<!-- Main Content Area -->
<div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
	<!-- Main Chart Area (Mock) -->
	<div
		class="flex min-h-[400px] flex-col rounded-[2.5rem] border border-border-subtle bg-surface p-8 shadow-glass backdrop-blur-2xl lg:col-span-2"
	>
		<div class="mb-8 flex items-center justify-between">
			<div>
				<h2 class="text-xl font-bold tracking-tight text-content">Revenue Overview</h2>
				<p class="mt-1 text-sm text-content-muted">Monthly recurring revenue over time</p>
			</div>
			<div class="flex items-center gap-2 rounded-xl bg-surface-soft p-1">
				<button
					class="rounded-lg bg-surface-strong px-3 py-1.5 text-xs font-bold tracking-wider text-content uppercase shadow-glass"
					>12M</button
				>
				<button
					class="rounded-lg px-3 py-1.5 text-xs font-bold tracking-wider text-content-muted uppercase transition-colors hover:text-content"
					>30D</button
				>
				<button
					class="rounded-lg px-3 py-1.5 text-xs font-bold tracking-wider text-content-muted uppercase transition-colors hover:text-content"
					>7D</button
				>
			</div>
		</div>

		<!-- Mock Chart Graphic -->
		<div class="relative mt-4 flex w-full flex-1 items-end justify-between gap-2">
			<!-- Grid lines -->
			<div class="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-10">
				{#each [0, 1, 2, 3, 4] as i (i)}
					<div class="w-full border-t border-black dark:border-white"></div>
				{/each}
			</div>

			<!-- Bars -->
			{#each [40, 60, 45, 80, 65, 90, 75, 100, 85, 110, 95, 120] as height, i (i)}
				<div
					class="group relative w-full cursor-pointer rounded-t-xl bg-surface-soft transition-colors hover:bg-surface-strong"
					style="height: {height}%"
				>
					<div
						class="absolute bottom-0 w-full rounded-t-xl bg-gradient-to-t from-[#FF3B30] to-[#FF9500] opacity-80 shadow-[0_0_15px_rgba(255,59,48,0.3)] transition-opacity group-hover:opacity-100"
						style="height: {height * 0.8}%"
					></div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Recent Activity -->
	<div
		class="flex flex-col rounded-[2.5rem] border border-border-subtle bg-surface p-8 shadow-glass backdrop-blur-2xl"
	>
		<div class="mb-8 flex items-center justify-between">
			<h2 class="text-xl font-bold tracking-tight text-content">
				{m.dashboard_recent_activity()}
			</h2>
			<button class="text-sm font-semibold text-brand transition-colors hover:brightness-110"
				>{m.dashboard_view_all()}</button
			>
		</div>

		<div class="flex-1 space-y-6">
			{#each recentActivity as activity, i (i)}
				<div class="group flex items-center gap-4">
					<div
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-soft transition-transform group-hover:scale-110"
					>
						<span class="text-sm font-bold text-content-muted">{activity.user.charAt(0)}</span>
					</div>
					<div class="min-w-0 flex-1">
						<p class="truncate text-sm font-semibold text-content">
							{activity.user}
						</p>
						<p class="truncate text-xs text-content-muted">{activity.email}</p>
					</div>
					<div class="shrink-0 text-right">
						<p class="text-sm font-bold text-content">{activity.amount}</p>
						<p class="text-xs text-content-muted">{activity.time}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
