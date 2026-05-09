<script lang="ts">
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLInputAttributes, 'class' | 'value'> {
		class?: ClassValue;
		value?: HTMLInputAttributes['value'];
	}

	let { class: className, value = $bindable(), ...rest }: Props = $props();
</script>

<input
	bind:value
	{...rest}
	class={[
		'h-12 w-full rounded-interactive border border-border-subtle bg-surface-soft px-4 text-sm font-medium text-content shadow-glass backdrop-blur-2xl transition-all duration-500 outline-none placeholder:text-content-soft hover:border-border-strong focus:border-brand disabled:cursor-not-allowed disabled:opacity-60',
		className
	]}
/>
