<script lang="ts">
	import { Pagination as PaginationPrimitive, type PaginationPageProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends PaginationPageProps {
		class?: ClassValue;
	}

	let { class: className, page, ...rest }: Props = $props();
</script>

<PaginationPrimitive.Page
	{page}
	{...rest}
	class={[
		'inline-flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold tracking-tight transition-all duration-300',
		'hover:bg-black/5 dark:hover:bg-white/5',
		'data-[selected]:bg-[#FF3B30] data-[selected]:text-white data-[selected]:shadow-lg data-[selected]:shadow-red-500/20 dark:data-[selected]:bg-[#FF453A]',
		className
	]}
/>
