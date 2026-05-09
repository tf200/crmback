<script lang="ts">
	import { Select as SelectPrimitive, type SelectItemProps } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import Check from 'lucide-svelte/icons/check';

	interface Props extends SelectItemProps {
		class?: ClassValue;
		children?: Snippet;
	}

	let { class: className, children: itemContent, ...rest }: Props = $props();
</script>

<SelectPrimitive.Item
	{...rest}
	class={[
		'group relative flex min-h-11 cursor-default items-center justify-between gap-3 rounded-[1.1rem] px-3 py-2.5 text-sm font-semibold text-content transition-all duration-300 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-brand/10 data-[highlighted]:text-brand',
		className
	]}
>
	{#snippet children({ selected })}
		<span class="truncate">{@render itemContent?.()}</span>
		{#if selected}
			<Check size={16} strokeWidth={2.5} class="shrink-0 text-brand" />
		{/if}
	{/snippet}
</SelectPrimitive.Item>
