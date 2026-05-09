<script lang="ts">
	import WorkEntryIntervals from './WorkEntryIntervals.svelte';
	import { InitialsAvatar, Panel } from '$lib/components/ui';
	import * as m from '$lib/paraglide/messages';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import FileText from 'lucide-svelte/icons/file-text';
	import NotebookText from 'lucide-svelte/icons/notebook-text';
	import type { ClassValue } from 'svelte/elements';
	import type { DailyActivityItem, DailyActivitySale } from '$lib/work-logs/types';

	interface Props {
		activity: DailyActivityItem;
		class?: ClassValue;
	}

	let { activity, class: className }: Props = $props();

	function formatMinutes(totalMinutes: number) {
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
	}

	function formatDateTime(value: string) {
		const date = new Date(value);

		if (Number.isNaN(date.getTime())) {
			return value;
		}

		return new Intl.DateTimeFormat(undefined, {
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}).format(date);
	}

	function getPhoneNumber(sale: DailyActivitySale) {
		return sale.customer.phone_number?.trim() || m.work_entries_admin_phone_fallback();
	}
</script>

<Panel padding="md" class={['rounded-[2.5rem] shadow-glass', className]}>
	<div class="flex flex-col gap-6">
		<div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
			<div class="flex items-center gap-4">
				<InitialsAvatar initials={activity.employee.initials} size="lg" tone="brand" />
				<div>
					<p class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase">
						{m.work_entries_employee()}
					</p>
					<h2 class="mt-1 text-2xl font-black tracking-tight text-content">
						{activity.employee.fullName}
					</h2>
					<p class="mt-1 font-medium text-content-muted">
						{m.work_entries_hours()}: {formatMinutes(activity.totalMinutes)}
					</p>
				</div>
			</div>

			<div class="flex flex-wrap gap-2">
				<div class="rounded-2xl bg-surface-soft px-3 py-2 text-sm font-semibold text-content-muted">
					{m.work_entries_admin_work_logs_title()}: {activity.workLogs.length}
				</div>
				<div class="rounded-2xl bg-surface-soft px-3 py-2 text-sm font-semibold text-content-muted">
					{m.work_entries_summary_intervals()}: {activity.intervals.length}
				</div>
			</div>
		</div>

		<div class="grid gap-3 md:grid-cols-3">
			<div
				class="rounded-[2rem] border border-orange-500/10 bg-orange-500/5 p-4 dark:border-orange-500/20 dark:bg-orange-500/10"
			>
				<div
					class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-orange-600 uppercase dark:text-orange-400"
				>
					<Clock3 size={12} />
					{m.work_entries_hours()}
				</div>
				<p class="mt-3 text-3xl font-black tracking-tight text-orange-700 dark:text-orange-300">
					{formatMinutes(activity.totalMinutes)}
				</p>
			</div>

			<div
				class="rounded-[2rem] border border-blue-500/10 bg-blue-500/5 p-4 dark:border-blue-500/20 dark:bg-blue-500/10"
			>
				<div
					class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-blue-600 uppercase dark:text-blue-400"
				>
					<NotebookText size={12} />
					{m.work_entries_admin_work_logs_title()}
				</div>
				<p class="mt-3 text-3xl font-black tracking-tight text-blue-700 dark:text-blue-300">
					{activity.workLogs.length}
				</p>
			</div>

			<div
				class="rounded-[2rem] border border-emerald-500/10 bg-emerald-500/5 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10"
			>
				<div
					class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-emerald-600 uppercase dark:text-emerald-400"
				>
					<Briefcase size={12} />
					{m.work_entries_contracts_sold()}
				</div>
				<p class="mt-3 text-3xl font-black tracking-tight text-emerald-700 dark:text-emerald-300">
					{activity.sales.length}
				</p>
			</div>
		</div>

		<div class="grid gap-4 xl:grid-cols-2">
			<section class="rounded-[2rem] border border-border-subtle bg-surface-soft p-5">
				<div
					class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
				>
					<Clock3 size={12} />
					{m.work_entries_admin_intervals_title()}
				</div>
				<div class="mt-4">
					<WorkEntryIntervals intervals={activity.intervals} compact={true} />
				</div>
			</section>

			<section class="rounded-[2rem] border border-border-subtle bg-surface-soft p-5">
				<div
					class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
				>
					<FileText size={12} />
					{m.work_entries_notes()}
				</div>
				{#if activity.notes.length === 0}
					<p class="mt-4 leading-relaxed font-medium text-content-muted">
						{m.work_entries_admin_notes_fallback()}
					</p>
				{:else}
					<div class="mt-4 grid gap-3">
						{#each activity.notes as note, index (`${activity.id}-${index}`)}
							<div class="rounded-[1.5rem] bg-surface-strong px-4 py-3">
								<p class="leading-relaxed font-medium text-content-muted">{note}</p>
							</div>
						{/each}
					</div>
				{/if}
			</section>
		</div>

		<section class="rounded-[2rem] border border-border-subtle bg-surface-soft p-5">
			<div
				class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
			>
				<Briefcase size={12} />
				{m.work_entries_admin_sold_contracts_title()}
			</div>

			{#if activity.sales.length === 0}
				<p class="mt-4 font-medium text-content-muted">
					{m.work_entries_no_sales()}
				</p>
			{:else}
				<div class="mt-4 flex flex-col divide-y divide-black/10 dark:divide-white/10">
					{#each activity.sales as sale (sale.id)}
						<div class="flex flex-col gap-5 py-6 first:pt-2 last:pb-0">
							<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
								<div class="flex items-center gap-3">
									<h3 class="text-lg font-bold tracking-tight text-content">
										{sale.customer.full_name}
									</h3>
									<span
										class="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
									>
										{formatDateTime(sale.soldAt)}
									</span>
								</div>

								<div class="flex flex-wrap items-center gap-2">
									<span
										class="rounded-full bg-surface-strong px-3 py-1 text-xs font-bold text-content-muted"
									>
										{sale.providerName}
									</span>
									<span
										class="rounded-full bg-surface-strong px-3 py-1 text-xs font-bold text-content-muted"
									>
										{sale.planName}
									</span>
								</div>
							</div>

							<div class="grid gap-6 sm:grid-cols-2">
								<div>
									<p class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase">
										Customer Details
									</p>
									<div class="mt-2 space-y-1">
										<p class="text-sm font-medium text-content">
											{sale.customer.email}
										</p>
										<p class="text-sm font-medium text-content-muted">
											{getPhoneNumber(sale)}
										</p>
										<p class="text-sm font-medium text-content-muted">
											BSN: <span class="font-mono">{sale.customer.bsn}</span>
										</p>
									</div>
								</div>

								{#if sale.notes?.trim()}
									<div>
										<p class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase">
											Notes
										</p>
										<p class="mt-2 text-sm leading-relaxed font-medium text-content-muted">
											{sale.notes.trim()}
										</p>
									</div>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			{/if}
		</section>
	</div>
</Panel>
