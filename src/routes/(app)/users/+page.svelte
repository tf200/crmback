<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Pathname, PathnameWithSearchOrHash } from '$app/types';
	import { Button, DataTable, Input, Pagination, Panel, StatusBadge } from '$lib/components/ui';
	import InitialsAvatar from '$lib/components/ui/InitialsAvatar.svelte';
	import * as m from '$lib/paraglide/messages.js';
	import PencilLine from 'lucide-svelte/icons/pencil-line';
	import Search from 'lucide-svelte/icons/search';
	import UserCheck from 'lucide-svelte/icons/user-check';
	import UserCog from 'lucide-svelte/icons/user-cog';
	import UserPlus from 'lucide-svelte/icons/user-plus';
	import UserRoundCheck from 'lucide-svelte/icons/user-round-check';
	import UserX from 'lucide-svelte/icons/user-x';
	import Users from 'lucide-svelte/icons/users';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import type { PageProps } from './$types';
	import type { UserFilter, UserRole, UserStatus } from './+page';

	type StatusTone = 'success' | 'warning' | 'danger';

	let { data }: PageProps = $props();

	let filterOptions = $derived([
		{ label: m.users_filter_all(), value: 'all' as UserFilter },
		{ label: m.users_filter_active(), value: 'active' as UserFilter },
		{ label: m.users_filter_pending(), value: 'pending' as UserFilter },
		{ label: m.users_filter_disabled(), value: 'disabled' as UserFilter },
		{ label: m.users_filter_admins(), value: 'admins' as UserFilter }
	]);

	let summaryCards = $derived([
		{
			label: m.users_summary_total(),
			caption: m.users_summary_total_caption(),
			value: data.summary.totalMembers.toString(),
			icon: Users,
			accent: 'text-brand'
		},
		{
			label: m.users_summary_admins(),
			caption: m.users_summary_admins_caption(),
			value: data.summary.adminCount.toString(),
			icon: UserCog,
			accent: 'text-orange-500 dark:text-orange-300'
		},
		{
			label: m.users_summary_pending(),
			caption: m.users_summary_pending_caption(),
			value: data.summary.pendingCount.toString(),
			icon: UserPlus,
			accent: 'text-orange-500 dark:text-orange-300'
		},
		{
			label: m.users_summary_disabled(),
			caption: m.users_summary_disabled_caption(),
			value: data.summary.disabledCount.toString(),
			icon: UserX,
			accent: 'text-red-500 dark:text-red-400'
		}
	]);

	function getRoleLabel(role: UserRole) {
		switch (role) {
			case 'admin':
				return m.users_role_admin();
			case 'employee':
				return m.users_role_employee();
		}
	}

	function getStatusLabel(status: UserStatus) {
		switch (status) {
			case 'active':
				return m.users_status_active();
			case 'pending':
				return m.users_status_pending();
			case 'disabled':
				return m.users_status_disabled();
		}
	}

	function getStatusTone(status: UserStatus): StatusTone {
		switch (status) {
			case 'active':
				return 'success';
			case 'pending':
				return 'warning';
			case 'disabled':
				return 'danger';
		}
	}

	function clearFilters() {
		void updateQuery({ search: '', filter: 'all', page: 1 });
	}

	let debounceTimeout: ReturnType<typeof setTimeout>;

	function handleSearchInput(e: Event) {
		const target = e.target as HTMLInputElement;
		const search = target.value;

		clearTimeout(debounceTimeout);
		debounceTimeout = setTimeout(() => {
			void updateQuery({ search: search.trim(), page: 1 });
		}, 400);
	}

	async function updateQuery(next: { search?: string; filter?: UserFilter; page?: number }) {
		const params = new SvelteURLSearchParams();
		const search = next.search !== undefined ? next.search : data.query.search;
		const filter = next.filter ?? data.query.filter;
		const page = next.page ?? data.meta.page;

		if (search) {
			params.set('search', search);
		}

		if (filter !== 'all') {
			params.set('filter', filter);
		}

		if (page > 1) {
			params.set('page', page.toString());
		}

		const query = params.toString();
		const target = query ? (`/users?${query}` as PathnameWithSearchOrHash) : ('/users' as Pathname);

		await goto(resolve(target), {
			replaceState: true,
			keepFocus: true,
			noScroll: true,
			invalidateAll: true
		});
	}

	let currentPage = $derived(data.meta.page);
	let visibleRangeStart = $derived(
		data.items.length === 0 ? 0 : (currentPage - 1) * data.meta.per_page + 1
	);
	let visibleRangeEnd = $derived(
		data.items.length === 0 ? 0 : visibleRangeStart + data.items.length - 1
	);

	const shortDateTimeFormatter = new Intl.DateTimeFormat(undefined, {
		month: 'short',
		day: 'numeric',
		hour: 'numeric',
		minute: '2-digit'
	});

	function getInitials(firstName: string, lastName: string) {
		return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
	}

	function formatDateTime(value: string | null) {
		if (!value) return null;
		return shortDateTimeFormatter.format(new Date(value));
	}
</script>

<div class="flex flex-col gap-6">
	<header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
		<div>
			<p class="text-[10px] font-bold tracking-[0.2em] text-brand uppercase">
				{m.nav_users()}
			</p>
			<h1 class="mt-2 text-4xl font-black tracking-tight text-content">{m.users_title()}</h1>
			<p class="mt-2 max-w-2xl font-medium text-content-muted">{m.users_subtitle()}</p>
		</div>

		<Button class="self-start lg:self-auto">
			<UserPlus size={18} strokeWidth={2.5} />
			{m.users_primary_cta()}
		</Button>
	</header>

	<section class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
		{#each summaryCards as card (card.label)}
			<Panel class="overflow-hidden rounded-[2rem]">
				<div
					class="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-white/70 via-white/20 to-transparent"
				></div>
				<div class="flex items-start justify-between gap-4">
					<div>
						<p class="text-[10px] font-bold tracking-[0.2em] text-content-soft uppercase">
							{card.label}
						</p>
						<p class="mt-4 text-4xl font-black tracking-tight text-content">{card.value}</p>
						<p class="mt-2 text-sm font-medium text-content-muted">{card.caption}</p>
					</div>

					<div
						class="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.4rem] border border-white/30 bg-white/60 shadow-lg shadow-black/5 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 {card.accent}"
					>
						<card.icon size={22} strokeWidth={2.4} />
					</div>
				</div>
			</Panel>
		{/each}
	</section>

	<Panel padding="none" class="overflow-hidden">
		<div
			class="flex flex-col gap-4 border-b border-black/5 px-6 py-6 lg:flex-row lg:items-center lg:justify-between dark:border-white/10"
		>
			<div>
				<h2 class="text-xl font-extrabold tracking-tight text-content">{m.users_title()}</h2>
				<p class="mt-1 text-sm font-medium text-content-muted">
					{m.users_results_count({ count: data.meta.total })}
				</p>
			</div>

			<div class="flex flex-col gap-4 md:flex-row md:items-center">
				<div class="group relative min-w-0 flex-1 md:w-72">
					<div
						class="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-content-soft transition-colors group-focus-within:text-brand"
					>
						<Search size={18} strokeWidth={2.5} />
					</div>
					{#key data.query.search}
						<Input
							name="search"
							type="text"
							value={data.query.search}
							oninput={handleSearchInput}
							placeholder={m.users_search_placeholder()}
							class="pl-11"
						/>
					{/key}
				</div>

				<div
					class="inline-flex w-full items-center gap-1 rounded-2xl border border-black/5 bg-black/5 p-1 backdrop-blur-2xl md:w-auto dark:border-white/10 dark:bg-white/5"
				>
					{#each filterOptions as option (option.value)}
						<button
							type="button"
							class={`inline-flex min-h-10 min-w-0 flex-1 items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold tracking-tight transition-all duration-500 outline-none sm:flex-none ${option.value === data.query.filter ? 'bg-white text-brand shadow-lg shadow-black/5 dark:bg-white/10 dark:text-white' : 'text-content-muted hover:text-content'}`}
							onclick={() => void updateQuery({ filter: option.value, page: 1 })}
						>
							{option.label}
						</button>
					{/each}
				</div>
			</div>
		</div>

		{#if data.items.length > 0}
			<DataTable
				rows={data.items}
				rowKey="id"
				minWidth="860px"
				bodyClass="divide-y divide-black/5 dark:divide-white/5"
			>
				{#snippet header()}
					<tr class="text-[10px] font-bold tracking-[0.2em] text-content-soft uppercase">
						<th class="w-[30%] px-6 py-5">{m.users_table_name()}</th>
						<th class="w-[22%] px-6 py-5">{m.users_table_email()}</th>
						<th class="w-[12%] px-6 py-5">{m.users_table_role()}</th>
						<th class="w-[12%] px-6 py-5">{m.users_table_status()}</th>
						<th class="w-[16%] px-6 py-5">{m.users_table_last_login()}</th>
						<th class="w-[8%] px-6 py-5 text-right">{m.users_table_actions()}</th>
					</tr>
				{/snippet}

				{#snippet row(user)}
					<tr
						class="group transition-colors duration-300 hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
					>
						<td class="px-6 py-4">
							<div class="flex items-center gap-3.5">
								<InitialsAvatar
									initials={getInitials(user.first_name, user.last_name)}
									tone={user.role_code === 'admin' ? 'brand' : 'surface'}
									class="relative"
								>
									{#if user.status === 'active'}
										<div
											class="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-zinc-900"
										></div>
									{/if}
								</InitialsAvatar>
								<div class="min-w-0">
									<p class="truncate text-[15px] font-bold tracking-tight text-content">
										{user.first_name}
										{user.last_name}
									</p>
									{#if user.address}
										<p class="mt-0.5 truncate text-xs font-medium text-content-soft">
											{user.address}
										</p>
									{/if}
								</div>
							</div>
						</td>
						<td class="px-6 py-4">
							<p class="truncate text-sm font-medium text-content-muted">{user.email}</p>
						</td>
						<td class="px-6 py-4">
							<span
								class="inline-flex rounded-xl border border-black/5 bg-black/5 px-3 py-1.5 text-[11px] font-bold tracking-tight text-content dark:border-white/10 dark:bg-white/5"
							>
								{getRoleLabel(user.role_code)}
							</span>
						</td>
						<td class="px-6 py-4">
							<StatusBadge label={getStatusLabel(user.status)} tone={getStatusTone(user.status)} />
						</td>
						<td class="px-6 py-4">
							{#if formatDateTime(user.last_login_at)}
								<p class="text-[13px] font-semibold text-content-soft">
									{formatDateTime(user.last_login_at)}
								</p>
							{:else}
								<p class="text-[13px] font-medium text-content-soft/60 italic">
									{m.users_never_logged_in()}
								</p>
							{/if}
						</td>
						<td class="px-6 py-4">
							<div class="flex items-center justify-end gap-1">
								<Button
									variant="ghost"
									class="h-9 w-9 rounded-xl p-0 text-content-soft hover:bg-brand/10 hover:text-brand"
									title={m.users_action_edit()}
								>
									<PencilLine size={16} strokeWidth={2.25} />
								</Button>

								{#if user.status === 'disabled'}
									<Button
										variant="ghost"
										class="h-9 w-9 rounded-xl p-0 text-content-soft hover:bg-emerald-500/10 hover:text-emerald-500"
										title={m.users_action_enable()}
									>
										<UserCheck size={16} strokeWidth={2.25} />
									</Button>
								{:else if user.status === 'active'}
									<Button
										variant="ghost"
										class="h-9 w-9 rounded-xl p-0 text-content-soft hover:bg-red-500/10 hover:text-red-500"
										title={m.users_action_disable()}
									>
										<UserX size={16} strokeWidth={2.25} />
									</Button>
								{/if}
							</div>
						</td>
					</tr>
				{/snippet}
			</DataTable>

			<div
				class="flex flex-col items-center justify-between gap-6 border-t border-black/5 px-8 py-6 md:flex-row dark:border-white/10"
			>
				<div class="flex flex-col items-center gap-1.5 md:items-start">
					<p class="text-sm font-bold tracking-tight text-content">
						{m.users_pagination_range({
							start: visibleRangeStart,
							end: visibleRangeEnd,
							total: data.meta.total
						})}
					</p>
					<div class="flex items-center gap-2">
						<div class="h-1 w-1 rounded-full bg-brand/40"></div>
						<p class="text-[10px] font-bold tracking-[0.2em] text-content-soft uppercase">
							{m.pagination_page_of({ current: currentPage, total: data.meta.total_pages })}
						</p>
					</div>
				</div>

				<Pagination.Root
					count={data.meta.total}
					perPage={data.meta.per_page}
					page={currentPage}
					onPageChange={(nextPage) => void updateQuery({ page: nextPage })}
				>
					{#snippet children({ pages })}
						<div class="flex items-center gap-2">
							<Pagination.PrevButton
								aria-label={m.pagination_previous()}
								class="rounded-2xl bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10"
							/>

							<div
								class="flex items-center gap-1 rounded-[1.25rem] border border-black/5 bg-black/5 p-1 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
							>
								{#each pages as item (item.key)}
									{#if item.type === 'ellipsis'}
										<span
											class="inline-flex h-9 w-9 items-center justify-center text-sm font-bold text-content-soft"
										>
											…
										</span>
									{:else}
										<Pagination.Page
											page={item}
											aria-label={`${item.value}`}
											class="h-9 w-9 rounded-xl text-[13px] data-[selected]:shadow-md"
										/>
									{/if}
								{/each}
							</div>

							<Pagination.NextButton
								aria-label={m.pagination_next()}
								class="rounded-2xl bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10"
							/>
						</div>
					{/snippet}
				</Pagination.Root>
			</div>
		{:else}
			<div class="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
				<div
					class="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-[2rem] bg-black/5 text-zinc-400 dark:bg-white/5 dark:text-zinc-500"
				>
					<UserRoundCheck size={30} strokeWidth={2.4} />
				</div>
				<div class="space-y-2">
					<h3 class="text-xl font-extrabold tracking-tight text-content">
						{m.users_empty_title()}
					</h3>
					<p class="max-w-md text-sm font-medium text-content-muted">{m.users_empty_subtitle()}</p>
				</div>

				<Button variant="secondary" onclick={clearFilters}>
					{m.users_action_clear_filters()}
				</Button>
			</div>
		{/if}
	</Panel>
</div>
