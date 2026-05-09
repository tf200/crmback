<script lang="ts">
	import { Tabs as TabsPrimitive, type TabsTriggerProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends TabsTriggerProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<TabsPrimitive.Trigger
	{...rest}
	class={[
		'inline-flex min-h-10 min-w-0 flex-1 items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold tracking-tight text-content-muted transition-all duration-500 outline-none hover:text-content focus-visible:ring-2 focus-visible:ring-brand/20 disabled:pointer-events-none disabled:opacity-50 data-[orientation=vertical]:w-full data-[state=active]:bg-brand data-[state=active]:text-white data-[state=active]:shadow-brand-glow',
		className
	]}
/>
