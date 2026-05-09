<script lang="ts">
	import { Dialog as DialogPrimitive, type DialogCloseProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends DialogCloseProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<DialogPrimitive.Close
	{...rest}
	class={[
		'inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white/70 text-content-muted shadow-lg shadow-black/5 backdrop-blur-2xl transition-all duration-500 hover:bg-white hover:text-content active:scale-95 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15',
		className
	]}
/>
