<script lang="ts">
	import { Tabs as TabsPrimitive, type TabsRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends TabsRootProps {
		class?: ClassValue;
	}

	let { class: className, value = $bindable(), ...rest }: Props = $props();
</script>

<TabsPrimitive.Root bind:value {...rest} class={className} />
