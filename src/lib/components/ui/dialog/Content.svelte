<script lang="ts">
	import { Dialog as DialogPrimitive, type DialogContentProps } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends DialogContentProps {
		class?: ClassValue;
		children?: Snippet;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DialogPrimitive.Portal>
	<DialogPrimitive.Overlay
		class="data-[state=closed]:animate-out data-[state=open]:animate-in fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-xl transition-all duration-500 dark:bg-black/60"
	/>
	<DialogPrimitive.Content
		{...rest}
		class={[
			'fixed top-1/2 left-1/2 z-50 max-h-[min(92vh,52rem)] w-[calc(100vw-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2.5rem] border border-black/5 bg-white/75 text-content shadow-2xl shadow-black/15 backdrop-blur-2xl transition-all duration-500 outline-none dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/50',
			className
		]}
	>
		{@render children?.()}
	</DialogPrimitive.Content>
</DialogPrimitive.Portal>
