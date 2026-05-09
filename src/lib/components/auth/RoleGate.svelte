<script lang="ts">
	import { hasRole } from '$lib/auth/roles';
	import { session } from '$lib/auth/session.svelte';
	import type { Role } from '$lib/auth/types';
	import type { Snippet } from 'svelte';

	type Props = {
		roles: Role | readonly Role[];
		match?: 'any' | 'all';
		fallback?: Snippet;
		children: Snippet;
	};

	let { roles, match = 'any', fallback, children }: Props = $props();

	let allowed = $derived(hasRole(session.user, roles, { match }));
</script>

{#if allowed}
	{@render children()}
{:else if fallback}
	{@render fallback()}
{/if}
