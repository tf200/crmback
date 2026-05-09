<script lang="ts">
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import UserMenu from '$lib/components/layout/UserMenu.svelte';
	import ThemeToggle from '$lib/components/ui/ThemeToggle.svelte';
	import * as m from '$lib/paraglide/messages';
	import { layoutState } from '$lib/state/layout.svelte';

	let { children } = $props();
</script>

<div
	class="relative min-h-screen overflow-hidden bg-background font-sans text-content selection:bg-brand/30"
>
	<!-- Ambient Background Blobs -->
	<div
		class="pointer-events-none fixed right-[-10%] bottom-[-20%] h-[50%] w-[50%] rounded-full bg-orange-500/10 blur-[120px]"
	></div>

	<Sidebar />

	<!-- Mobile Header -->
	<header
		class="fixed top-0 right-0 left-0 z-30 flex h-16 items-center justify-between border-b border-border-subtle bg-surface px-4 backdrop-blur-2xl sm:hidden"
	>
		<div class="flex items-center gap-3">
			<div
				class="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B30] to-[#FF9500] text-white shadow-lg shadow-red-500/20"
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg
				>
			</div>
			<span class="text-lg font-extrabold tracking-tight">{m.app_name()}</span>
		</div>
		<div class="flex items-center gap-2">
			<ThemeToggle compact class="h-10 w-10 rounded-xl p-2" />
			<UserMenu />
		</div>
	</header>

	<!-- Main Content Area -->
	<main
		class="min-h-screen p-4 pt-24 transition-all duration-500 ease-in-out sm:p-8 sm:pt-24"
		style="--sidebar-width: {layoutState.sidebarCollapsed ? '88px' : '256px'};"
	>
		<div class="mx-auto h-full max-w-7xl">
			{@render children()}
		</div>
	</main>
</div>

<style>
	main {
		padding-left: 1rem;
	}
	@media (min-width: 640px) {
		main {
			padding-left: calc(var(--sidebar-width) + 2rem);
		}
	}
</style>
