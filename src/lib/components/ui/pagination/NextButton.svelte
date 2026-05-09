<script lang="ts">
	import { Pagination as PaginationPrimitive, type PaginationNextButtonProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import ChevronRight from 'lucide-svelte/icons/chevron-right';

	interface Props extends PaginationNextButtonProps {
		class?: ClassValue;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<PaginationPrimitive.NextButton
	{...rest}
	class={[
		'inline-flex h-10 items-center justify-center gap-1 rounded-2xl px-3 text-sm font-semibold tracking-tight transition-all duration-300',
		'hover:bg-black/5 dark:hover:bg-white/5',
		'disabled:pointer-events-none disabled:opacity-50',
		className
	]}
>
	{#if children}
		{@render children()}
	{:else}
		<span class="sr-only">Next</span>
		<ChevronRight size={20} strokeWidth={2.5} />
	{/if}
</PaginationPrimitive.NextButton>
