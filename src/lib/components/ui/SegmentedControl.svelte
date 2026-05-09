<script lang="ts">
	import { RadioGroup } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface SegmentedControlOption {
		label: string;
		value: string;
		disabled?: boolean;
	}

	interface Props {
		class?: ClassValue;
		itemClass?: ClassValue;
		label?: string;
		options: SegmentedControlOption[];
		value?: string;
	}

	let { class: className, itemClass, label, options, value = $bindable() }: Props = $props();
</script>

<RadioGroup.Root
	bind:value
	aria-label={label}
	orientation="horizontal"
	class={[
		'inline-flex w-full items-center gap-1 rounded-[1.4rem] border border-border-subtle/80 bg-surface-soft p-1 shadow-glass backdrop-blur-2xl sm:w-auto',
		className
	]}
>
	{#each options as option (option.value)}
		<RadioGroup.Item
			value={option.value}
			disabled={option.disabled}
			class={[
				'inline-flex min-h-10 min-w-0 flex-1 items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold tracking-tight text-content-muted transition-all duration-500 outline-none hover:text-content focus-visible:ring-2 focus-visible:ring-brand/20 disabled:pointer-events-none disabled:opacity-50 data-[state=checked]:bg-brand data-[state=checked]:text-white data-[state=checked]:shadow-brand-glow sm:flex-none',
				itemClass
			]}
		>
			{option.label}
		</RadioGroup.Item>
	{/each}
</RadioGroup.Root>
