<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Pathname, PathnameWithSearchOrHash } from '$app/types';
	import { Button, InitialsAvatar, Input } from '$lib/components/ui';
	import RoleGate from '$lib/components/auth/RoleGate.svelte';
	import EmployeeWorkEntriesView from './_components/EmployeeWorkEntriesView.svelte';
	import InlineSummaryStrip from './_components/InlineSummaryStrip.svelte';
	import WorkEntryCard from './_components/WorkEntryCard.svelte';
	import * as m from '$lib/paraglide/messages';
	import ChevronLeft from 'lucide-svelte/icons/chevron-left';
	import ChevronRight from 'lucide-svelte/icons/chevron-right';
	import Search from 'lucide-svelte/icons/search';
	import Calendar from 'lucide-svelte/icons/calendar';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import NotebookText from 'lucide-svelte/icons/notebook-text';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function addDays(day: string, amount: number) {
		return new Date(Date.parse(`${day}T00:00:00Z`) + amount * 24 * 60 * 60 * 1000)
			.toISOString()
			.slice(0, 10);
	}

	function buildHref(day: string, search = data.search) {
		const params = new SvelteURLSearchParams();
		params.set('day', day);
		if (search) {
			params.set('search', search);
		}
		const query = params.toString();
		const target = query
			? (`/work-entries?${query}` as PathnameWithSearchOrHash)
			: ('/work-entries' as Pathname);
		return resolve(target);
	}

	async function navigateTo(day: string, search = data.search) {
		await goto(buildHref(day, search), {
			replaceState: true,
			keepFocus: true,
			noScroll: true,
			invalidateAll: true
		});
	}

	function formatDayLabel(day: string) {
		return new Intl.DateTimeFormat(undefined, {
			weekday: 'long',
			month: 'long',
			day: 'numeric'
		}).format(new Date(`${day}T00:00:00Z`));
	}

	function formatMinutes(totalMinutes: number) {
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
	}

	let selectedDayLabel = $derived(formatDayLabel(data.selectedDay));

	let selectedActivityId = $state<string | null>(null);

	let activeActivity = $derived.by(() => {
		if (data.activities.length === 0) return null;
		if (selectedActivityId) {
			const found = data.activities.find((a) => a.id === selectedActivityId);
			if (found) return found;
		}
		return data.activities[0];
	});

	function selectActivity(activityId: string) {
		selectedActivityId = activityId;
		if (window.innerWidth < 1024) {
			document
				.getElementById('detail-view')
				?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
</script>

<div class="relative min-h-screen pb-12">
	<!-- Ambient Background Layers -->
	<div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-surface-soft">
		<div
			class="absolute top-[20%] right-[5%] h-[40%] w-[40%] rounded-full bg-orange-500/15 blur-[120px] dark:bg-orange-500/10"
		></div>
		<div
			class="absolute -bottom-[10%] left-[20%] h-[40%] w-[40%] rounded-full bg-red-600/10 blur-[120px] dark:bg-red-500/5"
		></div>
	</div>

	<!-- Admin View -->
	<RoleGate roles="admin">
		<div class="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
			<header class="relative pt-12 sm:pt-16">
				<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
					<div class="space-y-4">
						<div
							class="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-1.5 backdrop-blur-md"
						>
							<Calendar size={14} class="text-brand" />
							<span class="text-[10px] font-bold tracking-[0.2em] text-brand uppercase">
								{m.work_entries_selected_day()}
							</span>
						</div>

						<h1 class="text-5xl font-black tracking-tight text-content sm:text-6xl">
							{selectedDayLabel}
						</h1>

						<div class="max-w-2xl space-y-1">
							<p class="text-xl font-bold tracking-tight text-content">
								{m.work_entries_admin_results_title()}
							</p>
							<p class="text-base font-medium text-content-muted">
								{m.work_entries_admin_results_subtitle()}
							</p>
						</div>
					</div>

					<div class="hidden lg:block">
						<div
							class="inline-flex items-center justify-center rounded-2xl bg-surface-soft px-4 py-2 backdrop-blur-md"
						>
							<p class="text-sm font-bold tracking-wide text-content-muted">
								{m.work_entries_title()}
							</p>
						</div>
					</div>
				</div>
			</header>

			<!-- Sticky Control Panel -->
			<div class="sticky top-6 z-30">
				<div
					class="flex flex-col gap-4 rounded-[2.5rem] border border-border-subtle bg-surface p-4 shadow-glass backdrop-blur-2xl transition-all duration-500 md:flex-row md:items-center md:justify-between"
				>
					<div class="flex items-center gap-2">
						<Button
							type="button"
							variant="secondary"
							aria-label={m.work_entries_day_previous()}
							class="h-12 w-12 rounded-[1.25rem] bg-surface-soft px-0 shadow-glass backdrop-blur-md hover:bg-surface-strong"
							onclick={() => navigateTo(addDays(data.selectedDay, -1))}
						>
							<ChevronLeft size={20} strokeWidth={2.5} class="text-content-muted" />
						</Button>

						<Button
							type="button"
							variant="secondary"
							class="h-12 flex-1 rounded-[1.25rem] bg-surface-soft px-6 font-bold shadow-glass backdrop-blur-md hover:bg-surface-strong sm:flex-none"
							onclick={() => navigateTo(data.today)}
						>
							{m.work_entries_day_today()}
						</Button>

						<Button
							type="button"
							variant="secondary"
							aria-label={m.work_entries_day_next()}
							class="h-12 w-12 rounded-[1.25rem] bg-surface-soft px-0 shadow-glass backdrop-blur-md hover:bg-surface-strong"
							onclick={() => navigateTo(addDays(data.selectedDay, 1))}
						>
							<ChevronRight size={20} strokeWidth={2.5} class="text-content-muted" />
						</Button>
					</div>

					<form method="GET" class="flex flex-1 items-center gap-3 md:max-w-md">
						<input type="hidden" name="day" value={data.selectedDay} />
						<div class="group relative flex-1">
							<div
								class="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-content-soft transition-colors group-focus-within:text-brand"
							>
								<Search size={20} strokeWidth={2.5} />
							</div>
							<Input
								name="search"
								value={data.search}
								type="search"
								placeholder={m.work_entries_admin_search_placeholder()}
								aria-label={m.work_entries_admin_search_label()}
								class="h-12 w-full rounded-[1.25rem] border-0 bg-surface-soft pr-4 pl-12 font-medium placeholder:text-content-soft focus-visible:ring-2 focus-visible:ring-brand/40"
							/>
						</div>

						<Button
							type="submit"
							class="h-12 rounded-[1.25rem] bg-brand px-6 font-bold text-white shadow-brand-glow transition-all active:scale-95"
						>
							{m.work_entries_search_action()}
						</Button>
					</form>
				</div>
			</div>

			<div class="flex flex-col gap-8">
				<section aria-label="Summary">
					<InlineSummaryStrip summary={data.summary} />
				</section>

				<section aria-label="Work Entries">
					{#if data.activities.length === 0}
						<div
							class="flex flex-col items-center justify-center gap-6 rounded-[2.5rem] border border-border-subtle bg-surface-soft px-6 py-24 text-center shadow-glass backdrop-blur-2xl"
						>
							<div
								class="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-gradient-to-br from-surface-soft to-surface text-content-soft shadow-inner"
							>
								<Search size={40} strokeWidth={2} />
							</div>

							<div class="max-w-md space-y-2">
								<h2 class="text-3xl font-black tracking-tight text-content">
									{m.work_entries_admin_empty_title()}
								</h2>
								<p class="text-lg font-medium text-content-muted">
									{m.work_entries_admin_empty_subtitle()}
								</p>
							</div>

							{#if data.search}
								<Button
									type="button"
									variant="secondary"
									class="mt-4 h-12 rounded-[1.25rem] bg-surface-strong px-6 font-bold shadow-glass backdrop-blur-md transition-all hover:bg-surface-soft active:scale-95"
									onclick={() => navigateTo(data.selectedDay, '')}
								>
									{m.work_entries_clear_search()}
								</Button>
							{/if}
						</div>
					{:else}
						<!-- Master-Detail Layout -->
						<div class="grid gap-6 lg:grid-cols-[380px_1fr] xl:grid-cols-[420px_1fr]">
							<!-- Master List (Left Sidebar) -->
							<div class="flex flex-col gap-3">
								<h2
									class="px-2 text-sm font-extrabold tracking-[0.1em] text-content-muted uppercase"
								>
									{m.work_entries_employee()} ({data.activities.length})
								</h2>

								<div class="flex flex-col gap-2">
									{#each data.activities as activity (activity.id)}
										{@const isActive = activeActivity?.id === activity.id}
										<button
											type="button"
											class={[
												'group relative flex items-center gap-4 overflow-hidden rounded-[2rem] border px-4 py-4 text-left transition-all duration-300',
												isActive
													? 'border-transparent bg-[#FF3B30] text-white shadow-xl shadow-red-500/20 dark:bg-[#FF453A]'
													: 'border-border-subtle bg-surface hover:bg-surface-strong focus-visible:ring-2 focus-visible:ring-brand/40'
											]}
											aria-current={isActive ? 'true' : undefined}
											onclick={() => selectActivity(activity.id)}
										>
											<InitialsAvatar
												initials={activity.employee.initials}
												tone={isActive ? 'inverse' : 'surface'}
												class={isActive
													? undefined
													: 'border-border-subtle bg-surface-strong shadow-glass'}
											/>

											<div class="min-w-0 flex-1">
												<p
													class={[
														'truncate text-base font-bold tracking-tight transition-colors duration-300',
														isActive ? 'text-white' : 'text-content'
													]}
												>
													{activity.employee.fullName}
												</p>

												<div class="mt-2 flex flex-wrap gap-2">
													<span
														class={[
															'inline-flex items-center gap-1 rounded-xl px-2 py-0.5 text-xs font-bold transition-colors duration-300',
															isActive
																? 'bg-white/20 text-white'
																: 'bg-surface-soft text-content-muted'
														]}
													>
														<Clock3 size={12} strokeWidth={2.5} />
														{formatMinutes(activity.totalMinutes)}
													</span>
													<span
														class={[
															'inline-flex items-center gap-1 rounded-xl px-2 py-0.5 text-xs font-bold transition-colors duration-300',
															isActive
																? 'bg-white/20 text-white'
																: 'bg-surface-soft text-content-muted'
														]}
													>
														<NotebookText size={12} strokeWidth={2.5} />
														{activity.workLogs.length}
													</span>
													{#if activity.sales.length > 0}
														<span
															class={[
																'inline-flex items-center gap-1 rounded-xl px-2 py-0.5 text-xs font-bold transition-colors duration-300',
																isActive
																	? 'bg-white/20 text-white'
																	: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
															]}
														>
															<Briefcase size={12} strokeWidth={2.5} />
															{activity.sales.length}
														</span>
													{/if}
												</div>
											</div>
										</button>
									{/each}
								</div>
							</div>

							<!-- Detail View (Right Main Area) -->
							<div id="detail-view" class="scroll-mt-32">
								{#if activeActivity}
									{#key activeActivity.id}
										<div
											class="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500"
										>
											<WorkEntryCard activity={activeActivity} />
										</div>
									{/key}
								{/if}
							</div>
						</div>
					{/if}
				</section>
			</div>
		</div>
	</RoleGate>

	<!-- Employee View -->
	{#if data.isEmployee}
		<EmployeeWorkEntriesView {data} />
	{/if}
</div>
