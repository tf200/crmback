<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import * as authModule from '$lib/auth/service';
	import * as m from '$lib/paraglide/messages.js';
	import LogOut from 'lucide-svelte/icons/log-out';
	import LoaderCircle from 'lucide-svelte/icons/loader-circle';
	import type { ClassValue } from 'svelte/elements';

	type AuthService = {
		logout: () => Promise<unknown>;
	};

	const authService = (
		'authService' in authModule ? authModule.authService : authModule
	) as AuthService;

	interface Props {
		/** Visual variant: full button with label, or icon-only */
		variant?: 'full' | 'icon';
		/** Additional CSS classes */
		class?: ClassValue;
		/** Called after successful logout, before redirect */
		onlogout?: () => void;
	}

	let { variant = 'full', class: className, onlogout }: Props = $props();

	let status = $state<'idle' | 'loading' | 'error'>('idle');
	let errorTimeout: ReturnType<typeof setTimeout> | undefined;

	async function handleLogout() {
		if (status === 'loading') return;

		status = 'loading';

		try {
			await authService.logout();
			onlogout?.();
			await goto(resolve('/login' as Pathname), { replaceState: true });
		} catch {
			status = 'error';
			// Auto-clear error after 3 seconds
			errorTimeout = setTimeout(() => {
				status = 'idle';
			}, 3000);
		}
	}

	$effect(() => {
		return () => {
			if (errorTimeout) clearTimeout(errorTimeout);
		};
	});
</script>

{#if variant === 'icon'}
	<button
		type="button"
		onclick={handleLogout}
		disabled={status === 'loading'}
		class={[
			'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-all duration-300',
			status === 'error'
				? 'animate-shake bg-danger/15 text-danger'
				: 'text-content-muted hover:bg-danger/10 hover:text-danger',
			status === 'loading' && 'cursor-wait',
			className
		]}
		title={status === 'loading' ? m.logout_loading() : m.nav_logout()}
		aria-label={status === 'loading' ? m.logout_loading() : m.nav_logout()}
	>
		{#if status === 'loading'}
			<LoaderCircle size={18} strokeWidth={2.5} class="animate-spin" />
		{:else}
			<LogOut size={18} strokeWidth={2.5} />
		{/if}
	</button>
{:else}
	<button
		type="button"
		onclick={handleLogout}
		disabled={status === 'loading'}
		class={[
			'group relative flex w-full items-center gap-3 rounded-2xl px-3 py-3 font-semibold tracking-tight transition-all duration-300',
			status === 'error'
				? 'animate-shake bg-danger/10 text-danger'
				: 'text-content-muted hover:bg-danger/10 hover:text-danger',
			status === 'loading' && 'cursor-wait opacity-80',
			className
		]}
	>
		<div class="flex h-6 w-6 shrink-0 items-center justify-center">
			{#if status === 'loading'}
				<LoaderCircle size={20} strokeWidth={2.5} class="animate-spin" />
			{:else}
				<LogOut size={20} strokeWidth={2.5} />
			{/if}
		</div>

		<span class="whitespace-nowrap transition-opacity duration-300">
			{#if status === 'loading'}
				{m.logout_loading()}
			{:else if status === 'error'}
				{m.logout_error()}
			{:else}
				{m.nav_logout()}
			{/if}
		</span>
	</button>
{/if}

<style>
	@keyframes shake {
		0%,
		100% {
			transform: translateX(0);
		}
		10%,
		30%,
		50%,
		70%,
		90% {
			transform: translateX(-2px);
		}
		20%,
		40%,
		60%,
		80% {
			transform: translateX(2px);
		}
	}

	:global(.animate-shake) {
		animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
	}
</style>
