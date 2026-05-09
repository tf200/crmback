<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import { session } from '$lib/auth/session.svelte';
	import InitialsAvatar from '$lib/components/ui/InitialsAvatar.svelte';
	import LogoutButton from '$lib/components/auth/LogoutButton.svelte';
	import * as m from '$lib/paraglide/messages.js';
	import ChevronDown from 'lucide-svelte/icons/chevron-down';
	import User from 'lucide-svelte/icons/user';
	import Settings from 'lucide-svelte/icons/settings';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		class?: ClassValue;
	}

	let { class: className }: Props = $props();

	let user = $derived(session.user);
	let initials = $derived.by(() => {
		if (!user) return '?';
		const first = user.email?.charAt(0) ?? '';
		return first.toUpperCase();
	});
	let displayName = $derived(user?.email ?? '');
	let roleLabel = $derived(user?.role ?? '');
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger
		class={[
			'group flex items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface/80 px-3 py-2 backdrop-blur-xl transition-all duration-300',
			'hover:bg-surface-strong hover:shadow-lg hover:shadow-black/5',
			'active:scale-[0.98]',
			'dark:hover:shadow-black/20',
			className
		]}
		aria-label={m.user_menu_aria()}
	>
		<InitialsAvatar {initials} size="md" tone="brand" />

		<div class="hidden flex-col items-start lg:flex">
			<span class="max-w-[140px] truncate text-sm font-semibold tracking-tight text-content">
				{displayName}
			</span>
			{#if roleLabel}
				<span class="ui-kicker text-[10px] text-content-soft">
					{roleLabel}
				</span>
			{/if}
		</div>

		<ChevronDown
			size={14}
			strokeWidth={2.5}
			class="ml-0.5 text-content-soft transition-transform duration-300 group-data-[state=open]:rotate-180 lg:ml-0"
		/>
	</DropdownMenu.Trigger>

	<DropdownMenu.Portal>
		<DropdownMenu.Content
			class="z-50 min-w-[220px] rounded-[1.75rem] border border-border-subtle bg-surface-strong p-2 shadow-glass-strong backdrop-blur-2xl"
			sideOffset={8}
			align="end"
			collisionPadding={16}
		>
			<!-- User info header -->
			<div class="mb-1 flex items-center gap-3 rounded-2xl px-3 py-3">
				<InitialsAvatar {initials} size="md" tone="brand" />
				<div class="flex min-w-0 flex-col">
					<span class="truncate text-sm font-bold tracking-tight text-content">
						{displayName}
					</span>
					{#if roleLabel}
						<span class="ui-kicker text-content-soft">{roleLabel}</span>
					{/if}
				</div>
			</div>

			<DropdownMenu.Separator class="mx-2 my-1 h-px bg-border-subtle" />

			<!-- Menu items -->
			<DropdownMenu.Item
				class="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-content-muted transition-colors duration-200 outline-none hover:bg-surface-soft hover:text-content focus:bg-surface-soft focus:text-content"
				onclick={() => goto(resolve('/settings' as Pathname))}
			>
				<User size={16} strokeWidth={2} />
				<span>{m.user_profile()}</span>
			</DropdownMenu.Item>

			<DropdownMenu.Item
				class="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-content-muted transition-colors duration-200 outline-none hover:bg-surface-soft hover:text-content focus:bg-surface-soft focus:text-content"
				onclick={() => goto(resolve('/settings' as Pathname))}
			>
				<Settings size={16} strokeWidth={2} />
				<span>{m.nav_settings()}</span>
			</DropdownMenu.Item>

			<DropdownMenu.Separator class="mx-2 my-1 h-px bg-border-subtle" />

			<!-- Logout -->
			<div class="px-1 py-1">
				<LogoutButton variant="full" />
			</div>
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
