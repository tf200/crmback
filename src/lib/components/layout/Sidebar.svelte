<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { Pathname } from '$app/types';
	import LogoutButton from '$lib/components/auth/LogoutButton.svelte';
	import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';
	import { layoutState } from '$lib/state/layout.svelte';
	import * as m from '$lib/paraglide/messages.js';
	import LayoutDashboard from 'lucide-svelte/icons/layout-dashboard';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import Users from 'lucide-svelte/icons/users';
	import BarChart3 from 'lucide-svelte/icons/bar-chart-3';
	import Settings from 'lucide-svelte/icons/settings';
	import ChevronLeft from 'lucide-svelte/icons/chevron-left';
	import ChevronRight from 'lucide-svelte/icons/chevron-right';
	import TentTree from 'lucide-svelte/icons/tent-tree';
	import { hasRole } from '$lib/auth/roles';
	import { session } from '$lib/auth/session.svelte';

	let collapsed = $derived(layoutState.sidebarCollapsed);

	const navItems = [
		{ href: '/dashboard', icon: LayoutDashboard, label: m.nav_dashboard() },
		{ href: '/work-entries', icon: Briefcase, label: m.nav_work_entries() },
		{ href: '/users', icon: Users, label: m.nav_users(), roles: ['admin'] as const },
		{ href: '/analytics', icon: BarChart3, label: m.nav_analytics(), roles: ['admin'] as const },
		{ href: '/settings', icon: Settings, label: m.nav_settings() }
	];

	let filteredNavItems = $derived(
		navItems.filter((item) => !item.roles || hasRole(session.user, item.roles))
	);

	function toggleCollapse() {
		layoutState.sidebarCollapsed = !layoutState.sidebarCollapsed;
	}
</script>

<aside
	class="fixed top-4 bottom-4 left-4 z-40 flex -translate-x-[120%] flex-col border border-border-subtle
		bg-surface shadow-glass backdrop-blur-2xl transition-all duration-500 ease-in-out sm:translate-x-0
		{collapsed ? 'w-[88px] rounded-[2rem]' : 'w-64 rounded-[2.5rem]'}"
>
	<!-- Header / Logo -->
	<div class="flex h-20 shrink-0 items-center px-6">
		<div class="flex items-center gap-3 overflow-hidden">
			<div
				class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF3B30] to-[#FF9500] text-white shadow-lg shadow-red-500/20"
			>
				<TentTree size={20} strokeWidth={2.5} />
			</div>
			<span
				class="text-xl font-extrabold tracking-tight whitespace-nowrap transition-opacity duration-300 {collapsed
					? 'w-0 opacity-0'
					: 'opacity-100'}"
			>
				{m.app_name()}
			</span>
		</div>
	</div>

	<!-- Navigation -->
	<nav class="flex-1 space-y-2 overflow-x-hidden overflow-y-auto px-4 py-4">
		{#each filteredNavItems as item (item.href)}
			{@const isActive = page.url.pathname.startsWith(item.href)}
			<a
				href={resolve(item.href as Pathname)}
				class="group relative flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-300
					{isActive
					? 'bg-[#FF3B30] text-white shadow-lg shadow-red-500/20 dark:bg-[#FF453A]'
					: 'text-content-muted hover:bg-surface-soft hover:text-content'}"
				title={collapsed ? item.label : undefined}
			>
				<div class="flex h-6 w-6 shrink-0 items-center justify-center">
					<item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
				</div>
				<span
					class="font-semibold tracking-tight whitespace-nowrap transition-opacity duration-300 {collapsed
						? 'hidden w-0 opacity-0'
						: 'opacity-100'}"
				>
					{item.label}
				</span>
			</a>
		{/each}
	</nav>

	<!-- Footer / Actions -->
	<div class="mt-auto shrink-0 space-y-2 p-4">
		<button
			onclick={toggleCollapse}
			class="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-content-muted transition-all duration-300 hover:bg-surface-soft hover:text-content"
			title={collapsed ? m.nav_expand() : m.nav_collapse()}
		>
			<div class="flex h-6 w-6 shrink-0 items-center justify-center">
				{#if collapsed}
					<ChevronRight size={20} strokeWidth={2.5} />
				{:else}
					<ChevronLeft size={20} strokeWidth={2.5} />
				{/if}
			</div>
			<span
				class="font-semibold tracking-tight whitespace-nowrap transition-opacity duration-300 {collapsed
					? 'hidden w-0 opacity-0'
					: 'opacity-100'}"
			>
				{m.nav_collapse()}
			</span>
		</button>

		<ThemeToggle compact={collapsed} />

		<LogoutButton variant={collapsed ? 'icon' : 'full'} />
	</div>
</aside>
