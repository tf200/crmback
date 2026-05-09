<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, SvelteHTMLElements } from 'svelte/elements';

	type Tone = 'default' | 'strong';
	type Padding = 'none' | 'sm' | 'md' | 'lg';

	interface Props extends Omit<SvelteHTMLElements['div'], 'class'> {
		children?: Snippet;
		class?: ClassValue;
		padding?: Padding;
		tone?: Tone;
	}

	const toneClasses: Record<Tone, ClassValue> = {
		default: 'glass-panel',
		strong: 'glass-panel-strong'
	};

	const paddingClasses: Record<Padding, ClassValue> = {
		none: '',
		sm: 'p-4 sm:p-5',
		md: 'p-6 sm:p-8',
		lg: 'p-8 sm:p-10'
	};

	let { children, class: className, padding = 'md', tone = 'default', ...rest }: Props = $props();
</script>

<div
	{...rest}
	class={[toneClasses[tone], paddingClasses[padding], 'relative w-full text-content', className]}
>
	{@render children?.()}
</div>
