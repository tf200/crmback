<script lang="ts">
	import { Tabs as TabsPrimitive, type TabsContentProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends TabsContentProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<TabsPrimitive.Content
	{...rest}
	class={['outline-none focus-visible:ring-2 focus-visible:ring-brand/20', className]}
/>
