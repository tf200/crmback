<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import { Button } from '$lib/components/ui';
	import WorkEntryIntervals from './WorkEntryIntervals.svelte';
	import { session } from '$lib/auth/session.svelte';
	import * as m from '$lib/paraglide/messages';
	import ChevronLeft from 'lucide-svelte/icons/chevron-left';
	import ChevronRight from 'lucide-svelte/icons/chevron-right';
	import Calendar from 'lucide-svelte/icons/calendar';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import NotebookPen from 'lucide-svelte/icons/notebook-pen';
	import Plus from 'lucide-svelte/icons/plus';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import type { WorkEntriesPageData } from '$lib/work-logs/types';

	interface Props {
		data: WorkEntriesPageData;
	}

	let { data }: Props = $props();

	function addDays(day: string, amount: number) {
		return new Date(Date.parse(`${day}T00:00:00Z`) + amount * 24 * 60 * 60 * 1000)
			.toISOString()
			.slice(0, 10);
	}

	function buildHref(day: string) {
		const params = new SvelteURLSearchParams();
		params.set('day', day);
		return resolve(`/work-entries?${params.toString()}` as Pathname);
	}

	async function navigateTo(day: string) {
		await goto(buildHref(day), {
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

	function formatDateTime(value: string) {
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return value;
		return new Intl.DateTimeFormat(undefined, {
			hour: '2-digit',
			minute: '2-digit'
		}).format(date);
	}

	function formatMinutes(totalMinutes: number) {
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
	}

	function getGreeting() {
		const hour = new Date().getHours();
		if (hour < 12) return m.work_entries_employee_greeting_morning();
		if (hour < 18) return m.work_entries_employee_greeting_afternoon();
		return m.work_entries_employee_greeting_evening();
	}

	let firstName = $derived(session.user?.name?.split(' ')[0] ?? '');
	let dayLabel = $derived(formatDayLabel(data.selectedDay));
	let activity = $derived(data.activities.length > 0 ? data.activities[0] : null);
</script>

<div class="flex flex-col gap-8 pb-24">
	<!-- Personal Header -->
	<header class="relative pt-12 sm:pt-16">
		<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="flex items-center gap-4">
				<div class="flex flex-col gap-3">
					<div
						class="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-1.5 backdrop-blur-md"
					>
						<Calendar size={14} class="text-brand" />
						<span class="text-[10px] font-bold tracking-[0.2em] text-brand uppercase">
							{m.work_entries_employee_kicker()}
						</span>
					</div>

					<div class="space-y-1">
						<h1 class="text-4xl font-black tracking-tight text-content sm:text-5xl">
							{getGreeting()}
							{firstName}
						</h1>
						<p class="text-lg font-semibold text-content-muted">
							{dayLabel}
						</p>
					</div>

					<p class="text-base font-medium text-content-muted">
						{m.work_entries_employee_tagline()}
					</p>
				</div>
			</div>
		</div>
	</header>

	<!-- Unified Toolbar (Day Navigator + Quick Stats) -->
	<div class="sticky top-6 z-30">
		<div
			class="flex items-center justify-between rounded-[2.5rem] border border-border-subtle bg-surface/80 p-2 shadow-glass backdrop-blur-2xl"
		>
			<div class="flex items-center gap-2">
				<Button
					type="button"
					variant="secondary"
					aria-label={m.work_entries_day_previous()}
					class="h-12 w-12 rounded-[2rem] bg-surface-soft px-0 shadow-sm hover:bg-surface-strong"
					onclick={() => navigateTo(addDays(data.selectedDay, -1))}
				>
					<ChevronLeft size={20} strokeWidth={2.5} class="text-content-muted" />
				</Button>

				<Button
					type="button"
					variant="secondary"
					class="h-12 rounded-[2rem] bg-surface-soft px-6 font-bold shadow-sm hover:bg-surface-strong"
					onclick={() => navigateTo(data.today)}
				>
					{m.work_entries_day_today()}
				</Button>

				<Button
					type="button"
					variant="secondary"
					aria-label={m.work_entries_day_next()}
					class="h-12 w-12 rounded-[2rem] bg-surface-soft px-0 shadow-sm hover:bg-surface-strong"
					onclick={() => navigateTo(addDays(data.selectedDay, 1))}
				>
					<ChevronRight size={20} strokeWidth={2.5} class="text-content-muted" />
				</Button>
			</div>

			<div class="hidden items-center gap-6 px-6 sm:flex">
				<div class="flex flex-col items-end">
					<span class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
						>{m.work_entries_employee_summary_hours()}</span
					>
					<span class="font-black text-content">{formatMinutes(data.summary.totalMinutes)}</span>
				</div>
				<div class="h-8 w-px bg-border-subtle"></div>
				<div class="flex flex-col items-end">
					<span class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
						>{m.work_entries_employee_summary_sales()}</span
					>
					<span class="font-black text-content">{data.summary.totalSales}</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Bento Grid for Data Entry & Viewing -->
	<section aria-label={m.work_entries_employee_section_title()} class="grid gap-6 xl:grid-cols-2">
		<!-- Time Tracking Panel -->
		<div
			class="flex flex-col gap-6 rounded-[2.5rem] border border-border-subtle bg-surface-soft p-6 shadow-glass backdrop-blur-2xl lg:p-8"
		>
			<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div class="flex items-center gap-4">
					<div
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.5rem] bg-brand/10 text-brand"
					>
						<Clock3 size={28} strokeWidth={2.5} />
					</div>
					<div>
						<h2 class="text-xl font-black tracking-tight text-content">
							{m.work_entries_employee_summary_hours()}
						</h2>
						<p class="mt-0.5 text-sm font-bold text-brand">
							{formatMinutes(activity?.totalMinutes || 0)} Total
						</p>
					</div>
				</div>

				<Button
					type="button"
					class="group h-12 w-full rounded-[1.5rem] border-none bg-brand px-5 font-bold text-white shadow-[0_0_20px_rgba(255,59,48,0.3)] transition-all hover:scale-[0.98] active:scale-95 sm:w-auto"
				>
					<Plus
						size={18}
						strokeWidth={3}
						class="mr-1.5 transition-transform group-hover:rotate-90"
					/>
					{m.work_entries_employee_action_log_hours()}
				</Button>
			</div>

			<div class="flex-1">
				{#if activity && activity.intervals.length > 0}
					<div class="rounded-[1.5rem] border border-border-subtle bg-surface p-4">
						<WorkEntryIntervals intervals={activity.intervals} compact={false} />
					</div>
				{:else}
					<div
						class="flex h-full min-h-[160px] flex-col items-center justify-center gap-2 rounded-[2rem] border-2 border-dashed border-border-subtle bg-surface/30 p-6 text-center"
					>
						<Clock3 size={32} strokeWidth={1.5} class="text-content-soft" />
						<p class="font-medium text-content-muted">No time logged for this day.</p>
					</div>
				{/if}
			</div>
		</div>

		<!-- Contracts Panel -->
		<div
			class="flex flex-col gap-6 rounded-[2.5rem] border border-border-subtle bg-surface-soft p-6 shadow-glass backdrop-blur-2xl lg:p-8"
		>
			<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div class="flex items-center gap-4">
					<div
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.5rem] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
					>
						<Briefcase size={28} strokeWidth={2.5} />
					</div>
					<div>
						<h2 class="text-xl font-black tracking-tight text-content">
							{m.work_entries_contracts_sold()}
						</h2>
						<p class="mt-0.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
							{activity?.sales.length || 0} Deals
						</p>
					</div>
				</div>

				<Button
					type="button"
					class="group h-12 w-full rounded-[1.5rem] border-none bg-emerald-500 px-5 font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:scale-[0.98] active:scale-95 sm:w-auto"
				>
					<Plus
						size={18}
						strokeWidth={3}
						class="mr-1.5 transition-transform group-hover:rotate-90"
					/>
					{m.work_entries_employee_action_add_contract()}
				</Button>
			</div>

			<div class="flex-1">
				{#if activity && activity.sales.length > 0}
					<div class="flex flex-col gap-3">
						{#each activity.sales as sale (sale.id)}
							<div
								class="flex flex-col gap-3 rounded-[1.5rem] border border-border-subtle bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
							>
								<div class="min-w-0">
									<p class="truncate font-bold tracking-tight text-content">
										{sale.customer.full_name}
									</p>
									<p class="truncate text-sm font-medium text-content-muted">
										{sale.providerName} • {sale.planName}
									</p>
								</div>
								<div class="shrink-0">
									<span
										class="inline-flex rounded-xl bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
									>
										{formatDateTime(sale.soldAt)}
									</span>
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<div
						class="flex h-full min-h-[160px] flex-col items-center justify-center gap-2 rounded-[2rem] border-2 border-dashed border-border-subtle bg-surface/30 p-6 text-center"
					>
						<Briefcase size={32} strokeWidth={1.5} class="text-content-soft" />
						<p class="font-medium text-content-muted">{m.work_entries_no_sales()}</p>
					</div>
				{/if}
			</div>
		</div>

		<!-- Notes Panel -->
		<div
			class="flex flex-col gap-6 rounded-[2.5rem] border border-border-subtle bg-surface-soft p-6 shadow-glass backdrop-blur-2xl lg:p-8 xl:col-span-2"
		>
			<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div class="flex items-center gap-4">
					<div
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.5rem] bg-orange-500/10 text-orange-600 dark:text-orange-400"
					>
						<NotebookPen size={28} strokeWidth={2.5} />
					</div>
					<div>
						<h2 class="text-xl font-black tracking-tight text-content">
							{m.work_entries_notes()}
						</h2>
						<p class="mt-0.5 text-sm font-bold text-orange-600 dark:text-orange-400">
							{activity?.notes.length || 0} Entries
						</p>
					</div>
				</div>

				<Button
					type="button"
					class="group h-12 w-full rounded-[1.5rem] border-none bg-orange-500 px-5 font-bold text-white shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all hover:scale-[0.98] active:scale-95 sm:w-auto"
				>
					<Plus
						size={18}
						strokeWidth={3}
						class="mr-1.5 transition-transform group-hover:rotate-90"
					/>
					{m.work_entries_employee_action_add_note()}
				</Button>
			</div>

			<div class="flex-1">
				{#if activity && activity.notes.length > 0}
					<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{#each activity.notes as note, idx (`note-${idx}`)}
							<div class="rounded-[1.5rem] border border-border-subtle bg-surface p-5 shadow-sm">
								<p class="leading-relaxed font-medium text-content-muted">
									{note}
								</p>
							</div>
						{/each}
					</div>
				{:else}
					<div
						class="flex h-full min-h-[160px] flex-col items-center justify-center gap-2 rounded-[2rem] border-2 border-dashed border-border-subtle bg-surface/30 p-6 text-center"
					>
						<NotebookPen size={32} strokeWidth={1.5} class="text-content-soft" />
						<p class="font-medium text-content-muted">No notes recorded today.</p>
					</div>
				{/if}
			</div>
		</div>
	</section>
</div>
