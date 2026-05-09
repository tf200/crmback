<script lang="ts">
	import { Dialog as DialogPrimitive, type DialogRootProps } from 'bits-ui';

	let { open = $bindable(false), ...rest }: DialogRootProps = $props();
</script>

<DialogPrimitive.Root bind:open {...rest} />
