<script lang="ts">
	import { Select as SelectPrimitive, type SelectRootProps, type WithoutChildren } from 'bits-ui';
	import type { Snippet } from 'svelte';

	type Props = WithoutChildren<SelectRootProps> & {
		children?: Snippet;
	};

	let { value = $bindable(), children, ...rest }: Props = $props();
</script>

<SelectPrimitive.Root bind:value={value as never} {...rest}>
	{@render children?.()}
</SelectPrimitive.Root>
