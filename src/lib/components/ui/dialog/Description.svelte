<script lang="ts">
	import { Dialog as DialogPrimitive, type DialogDescriptionProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends DialogDescriptionProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<DialogPrimitive.Description
	{...rest}
	class={['text-sm leading-6 font-medium text-content-muted', className]}
/>
