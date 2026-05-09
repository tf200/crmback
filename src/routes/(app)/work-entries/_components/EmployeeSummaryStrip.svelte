<script lang="ts">
	import { Panel } from '$lib/components/ui';
	import * as m from '$lib/paraglide/messages';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import NotebookText from 'lucide-svelte/icons/notebook-text';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import type { WorkEntriesSummary } from '$lib/work-logs/types';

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

<Panel
	class="rounded-[2rem] border border-border-subtle bg-surface p-4 shadow-glass backdrop-blur-2xl"
>
	<div class="grid gap-3 md:grid-cols-3">
		<div
			class="flex items-center gap-4 rounded-[2rem] border border-orange-500/10 bg-orange-500/5 p-4 dark:border-orange-500/20 dark:bg-orange-500/10"
		>
			<div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10">
				<Clock3 size={22} class="text-orange-600 dark:text-orange-400" strokeWidth={2.5} />
			</div>
			<div class="min-w-0 flex-1">
				<p
					class="text-[10px] font-bold tracking-[0.2em] text-orange-600 uppercase dark:text-orange-400"
				>
					{m.work_entries_employee_summary_hours()}
				</p>
				<p class="mt-1 text-2xl font-black tracking-tight text-orange-700 dark:text-orange-300">
					{formatMinutes(summary.totalMinutes)}
				</p>
			</div>
		</div>

		<div
			class="flex items-center gap-4 rounded-[2rem] border border-blue-500/10 bg-blue-500/5 p-4 dark:border-blue-500/20 dark:bg-blue-500/10"
		>
			<div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10">
				<NotebookText size={22} class="text-blue-600 dark:text-blue-400" strokeWidth={2.5} />
			</div>
			<div class="min-w-0 flex-1">
				<p
					class="text-[10px] font-bold tracking-[0.2em] text-blue-600 uppercase dark:text-blue-400"
				>
					{m.work_entries_employee_summary_entries()}
				</p>
				<p class="mt-1 text-2xl font-black tracking-tight text-blue-700 dark:text-blue-300">
					{summary.employeeCount}
				</p>
			</div>
		</div>

		<div
			class="flex items-center gap-4 rounded-[2rem] border border-emerald-500/10 bg-emerald-500/5 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10"
		>
			<div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10">
				<Briefcase size={22} class="text-emerald-600 dark:text-emerald-400" strokeWidth={2.5} />
			</div>
			<div class="min-w-0 flex-1">
				<p
					class="text-[10px] font-bold tracking-[0.2em] text-emerald-600 uppercase dark:text-emerald-400"
				>
					{m.work_entries_employee_summary_sales()}
				</p>
				<p class="mt-1 text-2xl font-black tracking-tight text-emerald-700 dark:text-emerald-300">
					{summary.totalSales}
				</p>
			</div>
		</div>
	</div>
</Panel>
