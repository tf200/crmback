<script lang="ts">
	import { Pagination as PaginationPrimitive, type PaginationPrevButtonProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import ChevronLeft from 'lucide-svelte/icons/chevron-left';

	interface Props extends PaginationPrevButtonProps {
		class?: ClassValue;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<PaginationPrimitive.PrevButton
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
		<ChevronLeft size={20} strokeWidth={2.5} />
		<span class="sr-only">Previous</span>
	{/if}
</PaginationPrimitive.PrevButton>
