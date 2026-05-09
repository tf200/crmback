<script lang="ts">
	import { Label as LabelPrimitive, type LabelRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends LabelRootProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<LabelPrimitive.Root
	{...rest}
	class={['flex items-center gap-2 text-sm font-semibold tracking-tight text-content', className]}
/>
