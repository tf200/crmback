<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	type Size = 'md' | 'lg';
	type Tone = 'surface' | 'inverse' | 'brand';

	interface Props {
		children?: Snippet;
		initials: string;
		class?: ClassValue;
		size?: Size;
		tone?: Tone;
	}

	const sizeClasses: Record<Size, ClassValue> = {
		md: 'h-12 w-12 rounded-[1.25rem] text-sm',
		lg: 'h-16 w-16 rounded-[1.75rem] text-xl'
	};

	const toneClasses: Record<Tone, ClassValue> = {
		surface:
			'border-white/40 bg-white/75 text-[#FF3B30] shadow-lg shadow-black/10 dark:border-white/10 dark:bg-zinc-900/60 dark:text-[#FF453A]',
		inverse:
			'border-white/20 bg-white/20 text-white shadow-md dark:border-white/10 dark:bg-black/20',
		brand:
			'border-white/40 bg-gradient-to-br from-[#FF9500] to-[#FF3B30] text-white shadow-lg shadow-red-500/20 backdrop-blur-2xl dark:border-white/10 dark:shadow-red-900/40'
	};

	let { children, initials, class: className, size = 'md', tone = 'surface' }: Props = $props();
</script>

<div
	class={[
		'flex shrink-0 items-center justify-center border font-black tracking-tight transition-colors duration-300',
		sizeClasses[size],
		toneClasses[tone],
		className
	]}
>
	{initials}
	{@render children?.()}
</div>
