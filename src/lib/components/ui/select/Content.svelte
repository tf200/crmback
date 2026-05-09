<script lang="ts">
	import { Select as SelectPrimitive, type SelectContentProps } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends SelectContentProps {
		class?: ClassValue;
		children?: Snippet;
	}

	let { class: className, children, sideOffset = 10, ...rest }: Props = $props();
</script>

<SelectPrimitive.Portal>
	<SelectPrimitive.Content
		{sideOffset}
		{...rest}
		class={[
			'z-50 max-h-72 min-w-[var(--bits-select-anchor-width)] overflow-hidden rounded-[1.5rem] border border-black/5 bg-white/85 p-1.5 text-content shadow-2xl shadow-black/10 backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-900/85 dark:shadow-black/40',
			className
		]}
	>
		<SelectPrimitive.Viewport class="p-1">
			{@render children?.()}
		</SelectPrimitive.Viewport>
	</SelectPrimitive.Content>
</SelectPrimitive.Portal>
