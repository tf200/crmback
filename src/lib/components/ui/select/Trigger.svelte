<script lang="ts">
	import { Select as SelectPrimitive, type SelectTriggerProps } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends SelectTriggerProps {
		class?: ClassValue;
		children?: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<SelectPrimitive.Trigger
	{...rest}
	class={[
		'flex h-12 w-full items-center justify-between gap-3 rounded-interactive border border-border-subtle bg-surface-soft px-4 text-left text-sm font-semibold text-content shadow-glass backdrop-blur-2xl transition-all duration-500 outline-none hover:border-border-strong focus:border-brand disabled:cursor-not-allowed disabled:opacity-60 data-[placeholder]:text-content-soft',
		className
	]}
>
	{@render children?.()}
</SelectPrimitive.Trigger>
