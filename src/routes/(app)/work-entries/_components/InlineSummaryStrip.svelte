<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import type { WorkEntriesSummary } from '$lib/work-logs/types';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import Users from 'lucide-svelte/icons/users';

	interface Props {
		summary: WorkEntriesSummary;
	}

	let { summary }: Props = $props();

	function formatMinutes(totalMinutes: number) {
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
	}
</script>

<div
	class="grid gap-3 rounded-[2rem] border border-border-subtle bg-surface p-3 shadow-glass backdrop-blur-2xl sm:grid-cols-3"
>
	<div class="flex items-center gap-3 rounded-[1.5rem] px-3 py-2.5">
		<div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand/10 text-brand">
			<Users size={18} strokeWidth={2.25} />
		</div>
		<div class="min-w-0">
			<p class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase">
				{m.work_entries_feed_results({ count: summary.employeeCount })}
			</p>
			<p class="mt-1 text-lg font-extrabold tracking-tight text-content">
				{summary.employeeCount}
			</p>
		</div>
	</div>

	<div
		class="flex items-center gap-3 rounded-[1.5rem] px-3 py-2.5 sm:border-x sm:border-border-subtle"
	>
		<div
			class="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300"
		>
			<Clock3 size={18} strokeWidth={2.25} />
		</div>
		<div class="min-w-0">
			<p class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase">
				{m.work_entries_summary_total_time()}
			</p>
			<p class="mt-1 text-lg font-extrabold tracking-tight text-content">
				{formatMinutes(summary.totalMinutes)}
			</p>
		</div>
	</div>

	<div class="flex items-center gap-3 rounded-[1.5rem] px-3 py-2.5">
		<div
			class="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
		>
			<Briefcase size={18} strokeWidth={2.25} />
		</div>
		<div class="min-w-0">
			<p class="text-[10px] font-bold tracking-[0.2em] text-content-muted uppercase">
				{m.work_entries_summary_sales()}
			</p>
			<p class="mt-1 text-lg font-extrabold tracking-tight text-content">
				{summary.totalSales}
			</p>
		</div>
	</div>
</div>
