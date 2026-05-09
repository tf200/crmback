<script lang="ts">
	import WorkEntryIntervals from './WorkEntryIntervals.svelte';
	import * as m from '$lib/paraglide/messages';
	import type { DailyActivityItem, DailyActivitySale } from '$lib/work-logs/types';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import FileText from 'lucide-svelte/icons/file-text';

	interface Props {
		activity: DailyActivityItem;
	}

	let { activity }: Props = $props();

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

<div class="grid gap-4 px-4 pt-1 pb-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:px-5">
	<section class="rounded-[1.75rem] border border-border-subtle bg-surface-soft p-4">
		<div
			class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
		>
			<Clock3 size={12} />
			{m.work_entries_admin_intervals_title()}
		</div>
		<div class="mt-3">
			<WorkEntryIntervals intervals={activity.intervals} compact={true} />
		</div>
	</section>

	<div class="grid gap-4">
		<section class="rounded-[1.75rem] border border-border-subtle bg-surface-soft p-4">
			<div
				class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
			>
				<Briefcase size={12} />
				{m.work_entries_admin_sold_contracts_title()}
			</div>

			{#if activity.sales.length === 0}
				<p class="mt-3 text-sm font-medium text-content-muted">
					{m.work_entries_no_sales()}
				</p>
			{:else}
				<div class="mt-3 grid gap-2">
					{#each activity.sales as sale (sale.id)}
						<div class="rounded-[1.25rem] border border-border-subtle bg-surface-strong px-3 py-3">
							<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
								<div class="min-w-0">
									<p class="truncate text-sm font-bold text-content">
										{sale.customer.full_name}
									</p>
									<p class="mt-1 text-xs font-medium break-all text-content-muted">
										{sale.customer.email}
									</p>
									<p class="mt-1 text-xs font-medium text-content-muted">
										{getPhoneNumber(sale)}
									</p>
								</div>

								<div class="flex flex-wrap gap-2 sm:max-w-[14rem] sm:justify-end">
									<span
										class="rounded-2xl bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
									>
										{formatDateTime(sale.soldAt)}
									</span>
									<span
										class="rounded-2xl bg-surface-soft px-2.5 py-1 text-xs font-semibold text-content-muted"
									>
										{sale.customer.bsn}
									</span>
								</div>
							</div>

							<div class="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-content-muted">
								<span class="rounded-2xl bg-surface-soft px-2.5 py-1">{sale.providerName}</span>
								<span class="rounded-2xl bg-surface-soft px-2.5 py-1">{sale.planName}</span>
							</div>

							<div
								class="mt-3 rounded-[1rem] bg-surface-soft px-3 py-2 text-xs leading-relaxed font-medium text-content-muted"
							>
								{sale.notes?.trim() || m.work_entries_admin_notes_fallback()}
							</div>
						</div>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-[1.75rem] border border-border-subtle bg-surface-soft p-4">
			<div
				class="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase"
			>
				<FileText size={12} />
				{m.work_entries_notes()}
			</div>

			{#if activity.notes.length === 0}
				<p class="mt-3 text-sm leading-relaxed font-medium text-content-muted">
					{m.work_entries_admin_notes_fallback()}
				</p>
			{:else}
				<div class="mt-3 grid gap-2">
					{#each activity.notes as note, index (`${activity.id}-${index}`)}
						<div
							class="rounded-[1.25rem] bg-surface-strong px-3 py-2.5 text-sm leading-relaxed font-medium text-content-muted"
						>
							{note}
						</div>
					{/each}
				</div>
			{/if}
		</section>
	</div>
</div>
