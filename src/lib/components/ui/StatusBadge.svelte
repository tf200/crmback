<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	type Tone = 'neutral' | 'success' | 'warning' | 'danger';
	type Size = 'sm' | 'md';

	interface Props {
		children?: Snippet;
		class?: ClassValue;
		label: string;
		size?: Size;
		tone?: Tone;
	}

	const toneClasses: Record<Tone, ClassValue> = {
		neutral:
			'border-black/10 bg-black/5 text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300',
		success:
			'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
		warning:
			'border-orange-500/20 bg-orange-500/10 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
		danger: 'border-red-500/20 bg-red-500/10 text-red-700 dark:bg-red-500/20 dark:text-red-300'
	};

	const sizeClasses: Record<Size, ClassValue> = {
		sm: 'rounded-xl px-2.5 py-1 text-[10px] tracking-[0.2em]',
		md: 'rounded-2xl px-3 py-1.5 text-xs tracking-[0.2em]'
	};

	let { children, class: className, label, size = 'sm', tone = 'neutral' }: Props = $props();
</script>

<span
	class={[
		'inline-flex items-center gap-2 border font-bold uppercase',
		toneClasses[tone],
		sizeClasses[size],
		className
	]}
>
	{@render children?.()}
	<span>{label}</span>
</span>
