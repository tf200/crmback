<script lang="ts">
	import { Dialog as DialogPrimitive, type DialogTitleProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends DialogTitleProps {
		class?: ClassValue;
	}

	let { class: className, level = 2, ...rest }: Props = $props();
</script>

<DialogPrimitive.Title
	{level}
	{...rest}
	class={['text-3xl font-black tracking-tight text-content', className]}
/>
