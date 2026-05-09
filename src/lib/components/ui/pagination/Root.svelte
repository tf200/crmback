<script lang="ts">
	import { Pagination as PaginationPrimitive, type PaginationRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	interface Props extends PaginationRootProps {
		class?: ClassValue;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<PaginationPrimitive.Root {...rest} class={['flex items-center gap-2', className]} />
