<script lang="ts">
	import { Button as ButtonPrimitive, type ButtonRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	type Variant = 'primary' | 'secondary' | 'ghost';

	type Props = ButtonRootProps & {
		class?: ClassValue;
		variant?: Variant;
	};

	const variantClasses: Record<Variant, ClassValue> = {
		primary:
			'bg-brand text-white shadow-brand-glow hover:brightness-110 focus-visible:brightness-105 dark:text-white',
		secondary:
			'border border-border-subtle/80 bg-surface-soft backdrop-blur-2xl text-content shadow-glass hover:bg-surface-strong',
		ghost:
			'border border-transparent bg-transparent text-content-muted hover:bg-surface-soft hover:text-content'
	};

	let { class: className, variant = 'primary', ...rest }: Props = $props();
</script>

<ButtonPrimitive.Root
	{...rest}
	class={[
		'glass-button inline-flex min-h-11 items-center justify-center gap-2 rounded-interactive px-4 py-3 text-sm font-semibold tracking-tight transition-all duration-500 disabled:pointer-events-none disabled:opacity-50',
		variantClasses[variant],
		className
	]}
/>
