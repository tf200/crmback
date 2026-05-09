<script lang="ts">
	import { Tabs as TabsPrimitive, type TabsListProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends TabsListProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<TabsPrimitive.List
	{...rest}
	class={[
		'inline-flex w-full items-center gap-1 rounded-[1.4rem] border border-border-subtle/80 bg-surface-soft p-1 shadow-glass backdrop-blur-2xl data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
		className
	]}
/>
