<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import type { DailyActivityInterval } from '$lib/work-logs/types';

	interface Props {
		intervals: DailyActivityInterval[];
		compact?: boolean;
	}

	let { intervals, compact = false }: Props = $props();

	function toMinutes(value: string) {
		const [hours, minutes] = value.split(':').map(Number);
		return hours * 60 + minutes;
	}

	function formatDuration(start: string, end: string) {
		const totalMinutes = toMinutes(end) - toMinutes(start);
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
	}

	const timelineSegments = $derived(
		intervals.map((interval) => {
			const startMinutes = toMinutes(interval.startTime);
			const endMinutes = toMinutes(interval.endTime);

			return {
				...interval,
				left: (startMinutes / (24 * 60)) * 100,
				width: ((endMinutes - startMinutes) / (24 * 60)) * 100,
				duration: formatDuration(interval.startTime, interval.endTime)
			};
		})
	);
</script>

{#if intervals.length === 0}
	<p class="font-medium text-zinc-600 dark:text-zinc-300">{m.work_entries_intervals_empty()}</p>
{:else}
	<div class={[compact ? 'space-y-3' : 'space-y-4']}>
		<div class="overflow-hidden rounded-full bg-black/8 p-1 dark:bg-white/8">
			<div class="relative h-3 rounded-full bg-black/5 dark:bg-white/5">
				{#each timelineSegments as segment (segment.id)}
					<div
						class="absolute top-0 h-full rounded-full bg-[#FF453A] shadow-[0_0_15px_rgba(255,59,48,0.5)]"
						style:left={`${segment.left}%`}
						style:width={`${segment.width}%`}
					></div>
				{/each}
			</div>
		</div>

		<div class={[compact ? 'grid gap-2' : 'grid gap-3']}>
			{#each timelineSegments as interval (interval.id)}
				<div
					class={[
						compact
							? 'rounded-[1.1rem] border border-black/5 bg-white/50 px-3 py-2.5 dark:border-white/10 dark:bg-zinc-900/30'
							: 'rounded-[1.5rem] border border-black/5 bg-white/70 p-4 dark:border-white/10 dark:bg-zinc-900/45'
					]}
				>
					<div class="flex items-start justify-between gap-3">
						<div>
							<p
								class={[
									compact
										? 'text-xs font-semibold text-zinc-700 dark:text-zinc-200'
										: 'mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-300'
								]}
							>
								{interval.startTime} — {interval.endTime}
							</p>
						</div>
						<span
							class={[
								compact
									? 'rounded-xl bg-black/5 px-2.5 py-1 text-xs font-bold text-zinc-600 dark:bg-white/5 dark:text-zinc-300'
									: 'rounded-xl bg-black/5 px-2.5 py-1 text-sm font-bold text-zinc-600 dark:bg-white/5 dark:text-zinc-300'
							]}
						>
							{interval.duration}
						</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
{/if}
