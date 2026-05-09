<script lang="ts">
	import * as m from '$lib/paraglide/messages.js';
	import {
		cycleThemePreference,
		getNextThemePreference,
		themeState,
		type ThemePreference
	} from '$lib/state/theme.svelte';
	import Moon from 'lucide-svelte/icons/moon';
	import Monitor from 'lucide-svelte/icons/monitor';
	import Sun from 'lucide-svelte/icons/sun';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		compact?: boolean;
		class?: ClassValue;
	}

	let { compact = false, class: className }: Props = $props();

	function getThemeLabel(preference: ThemePreference) {
		switch (preference) {
			case 'light':
				return m.theme_light();
			case 'dark':
				return m.theme_dark();
			default:
				return m.theme_system();
		}
	}

	let currentPreference = $derived(themeState.preference);
	let nextPreference = $derived(getNextThemePreference(currentPreference));
	let currentLabel = $derived(getThemeLabel(currentPreference));
	let nextLabel = $derived(getThemeLabel(nextPreference));
	let actionLabel = $derived(m.theme_switch_to({ theme: nextLabel }));
	let Icon = $derived.by(() => {
		switch (currentPreference) {
			case 'light':
				return Sun;
			case 'dark':
				return Moon;
			default:
				return Monitor;
		}
	});
</script>

<button
	type="button"
	onclick={cycleThemePreference}
	class={[
		'flex items-center text-content-muted transition-all duration-300 hover:bg-surface-soft hover:text-content active:scale-95',
		compact ? 'w-full justify-center rounded-2xl px-3 py-3' : 'w-full gap-3 rounded-2xl px-3 py-3',
		className
	]}
	title={actionLabel}
	aria-label={actionLabel}
>
	<div class="flex h-6 w-6 shrink-0 items-center justify-center">
		<Icon size={20} strokeWidth={2.5} />
	</div>

	{#if !compact}
		<span class="font-semibold tracking-tight whitespace-nowrap">{currentLabel}</span>
	{/if}
</button>
