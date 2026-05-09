<script lang="ts">
	import { InitialsAvatar } from '$lib/components/ui';
	import WorkEntryRowDetail from './WorkEntryRowDetail.svelte';
	import * as m from '$lib/paraglide/messages';
	import type { DailyActivityItem } from '$lib/work-logs/types';
	import ChevronDown from 'lucide-svelte/icons/chevron-down';
	import Briefcase from 'lucide-svelte/icons/briefcase';
	import Clock3 from 'lucide-svelte/icons/clock-3';
	import NotebookText from 'lucide-svelte/icons/notebook-text';

	interface Props {
		activity: DailyActivityItem;
		expanded?: boolean;
		detailId: string;
		onToggle: () => void;
	}

	let { activity, expanded = false, detailId, onToggle }: Props = $props();

	function formatMinutes(totalMinutes: number) {
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
	}
</script>

<div
	class="overflow-hidden rounded-[2rem] border border-border-subtle bg-surface shadow-glass backdrop-blur-2xl transition-all duration-500"
>
	<button
		type="button"
		class="flex w-full items-center gap-3 px-4 py-4 text-left transition-all duration-500 hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none sm:px-5"
		aria-expanded={expanded}
		aria-controls={detailId}
		onclick={onToggle}
	>
		<InitialsAvatar initials={activity.employee.initials} />

		<div class="min-w-0 flex-1">
			<div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
				<div class="min-w-0">
					<p class="truncate text-base font-bold tracking-tight text-content">
						{activity.employee.fullName}
					</p>
					<div
						class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-content-muted"
					>
						<span>{m.work_entries_employee()}</span>
						<span class="hidden h-1 w-1 rounded-full bg-border-strong sm:inline-block"></span>
						<span>{m.work_entries_hours()}: {formatMinutes(activity.totalMinutes)}</span>
					</div>
				</div>

				<div class="flex flex-wrap items-center gap-2 pr-2 sm:pr-4 lg:justify-end">
					<span
						class="inline-flex items-center gap-1.5 rounded-2xl bg-surface-soft px-2.5 py-1.5 text-xs font-semibold text-content-muted"
					>
						<Clock3 size={14} strokeWidth={2.25} />
						{formatMinutes(activity.totalMinutes)}
					</span>
					<span
						class="inline-flex items-center gap-1.5 rounded-2xl bg-surface-soft px-2.5 py-1.5 text-xs font-semibold text-content-muted"
					>
						<NotebookText size={14} strokeWidth={2.25} />
						{activity.workLogs.length}
					</span>
					{#if activity.sales.length > 0}
						<span
							class="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
						>
							<Briefcase size={14} strokeWidth={2.25} />
							{activity.sales.length}
						</span>
					{/if}
				</div>
			</div>
		</div>

		<div
			class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-soft text-content-muted transition-all duration-500"
		>
			<ChevronDown
				size={18}
				strokeWidth={2.5}
				class={expanded
					? 'rotate-180 transition-transform duration-500'
					: 'transition-transform duration-500'}
			/>
		</div>
	</button>

	{#if expanded}
		<div id={detailId} class="border-t border-border-subtle">
			<WorkEntryRowDetail {activity} />
		</div>
	{/if}
</div>
