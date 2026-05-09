<script lang="ts">
	import { Dialog as DialogPrimitive, type DialogTriggerProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends DialogTriggerProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<DialogPrimitive.Trigger
	{...rest}
	class={[
		'glass-button inline-flex min-h-11 items-center justify-center gap-2 rounded-interactive bg-brand px-4 py-3 text-sm font-semibold tracking-tight text-white shadow-brand-glow transition-all duration-500 hover:brightness-110 focus-visible:brightness-105 disabled:pointer-events-none disabled:opacity-50 dark:text-white',
		className
	]}
/>
