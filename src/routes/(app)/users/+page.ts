import type { PageLoad } from './$types';

export type UserRole = 'admin' | 'employee';
export type UserStatus = 'pending' | 'active' | 'disabled';
export type UserFilter = 'all' | 'active' | 'pending' | 'disabled' | 'admins';

export interface UserRecord {
	id: string;
	email: string;
	first_name: string;
	last_name: string;
	address?: string;
	phone_number?: string;
	role_code: UserRole;
	status: UserStatus;
	email_verified_at: string | null;
	last_login_at: string | null;
	created_at: string;
	updated_at: string;
}

export interface PaginationMeta {
	page: number;
	per_page: number;
	total: number;
	total_pages: number;
	has_previous_page: boolean;
	has_next_page: boolean;
}

export interface UsersResponse {
	items: UserRecord[];
	meta: PaginationMeta;
}

export interface UserSummary {
	totalMembers: number;
	adminCount: number;
	pendingCount: number;
	disabledCount: number;
}

export interface UsersQueryState {
	search: string;
	filter: UserFilter;
}

const MOCK_USERS: UserRecord[] = [
	{
		id: '8d75e6fc-8a31-4ec7-bfaf-6a2f0ec4aa7b',
		email: 'john@example.com',
		first_name: 'John',
		last_name: 'Doe',
		role_code: 'employee',
		status: 'active',
		email_verified_at: '2026-03-15T10:00:00Z',
		last_login_at: '2026-04-24T06:30:00Z',
		created_at: '2026-04-24T10:00:00Z',
		updated_at: '2026-04-24T10:00:00Z'
	},
	{
		id: '7bb6b2f4-3bf2-46f6-9177-9ea8bc7dd8ff',
		email: 'lena.fischer@crimson.app',
		first_name: 'Lena',
		last_name: 'Fischer',
		address: 'Amsterdam, Netherlands',
		phone_number: '+31612345678',
		role_code: 'admin',
		status: 'active',
		email_verified_at: '2026-01-10T10:00:00Z',
		last_login_at: '2026-04-24T08:20:00Z',
		created_at: '2026-01-10T10:00:00Z',
		updated_at: '2026-04-24T08:20:00Z'
	},
	{
		id: 'a4680f88-1e6a-4e12-9717-df93d4aeff01',
		email: 'noah.vandijk@crimson.app',
		first_name: 'Noah',
		last_name: 'van Dijk',
		address: 'Rotterdam, Netherlands',
		role_code: 'employee',
		status: 'active',
		email_verified_at: '2026-02-15T10:00:00Z',
		last_login_at: '2026-04-23T17:45:00Z',
		created_at: '2026-02-15T10:00:00Z',
		updated_at: '2026-04-23T17:45:00Z'
	},
	{
		id: '5f170fe4-d1a6-4473-bf3f-10304e5d642d',
		email: 'ava.janssen@crimson.app',
		first_name: 'Ava',
		last_name: 'Janssen',
		phone_number: '+31611223344',
		role_code: 'employee',
		status: 'active',
		email_verified_at: '2026-03-20T10:00:00Z',
		last_login_at: '2026-04-24T06:05:00Z',
		created_at: '2026-03-20T10:00:00Z',
		updated_at: '2026-04-24T06:05:00Z'
	},
	{
		id: 'fa1fc0e9-27ea-43b4-bb64-784e4f92f9a9',
		email: 'milan.smit@crimson.app',
		first_name: 'Milan',
		last_name: 'Smit',
		role_code: 'employee',
		status: 'active',
		email_verified_at: '2026-01-22T10:00:00Z',
		last_login_at: '2026-04-22T14:10:00Z',
		created_at: '2026-01-22T10:00:00Z',
		updated_at: '2026-04-22T14:10:00Z'
	},
	{
		id: '0d7c57d8-a38f-4fe2-a58a-bd2f0fb2208e',
		email: 'sofia.bakker@crimson.app',
		first_name: 'Sofia',
		last_name: 'Bakker',
		address: 'Eindhoven, Netherlands',
		role_code: 'admin',
		status: 'active',
		email_verified_at: '2026-02-10T10:00:00Z',
		last_login_at: '2026-04-24T09:05:00Z',
		created_at: '2026-02-10T10:00:00Z',
		updated_at: '2026-04-24T09:05:00Z'
	},
	{
		id: '2d05f470-0c58-4909-bb74-e7a2d8ecb42d',
		email: 'lucas.vermeer@crimson.app',
		first_name: 'Lucas',
		last_name: 'Vermeer',
		role_code: 'employee',
		status: 'pending',
		email_verified_at: null,
		last_login_at: null,
		created_at: '2026-04-20T10:00:00Z',
		updated_at: '2026-04-20T10:00:00Z'
	},
	{
		id: 'f726650e-e4cc-4d87-bfb8-0f1dd1de4a2a',
		email: 'emma.devries@crimson.app',
		first_name: 'Emma',
		last_name: 'de Vries',
		address: 'Leiden, Netherlands',
		role_code: 'employee',
		status: 'disabled',
		email_verified_at: '2026-01-05T10:00:00Z',
		last_login_at: '2026-04-18T11:30:00Z',
		created_at: '2026-01-05T10:00:00Z',
		updated_at: '2026-04-18T11:30:00Z'
	},
	{
		id: 'c270dd72-f893-4a1f-b86b-eb991f5f0c93',
		email: 'finn.kuipers@crimson.app',
		first_name: 'Finn',
		last_name: 'Kuipers',
		phone_number: '+31633445566',
		role_code: 'employee',
		status: 'active',
		email_verified_at: '2026-03-01T10:00:00Z',
		last_login_at: '2026-04-24T07:40:00Z',
		created_at: '2026-03-01T10:00:00Z',
		updated_at: '2026-04-24T07:40:00Z'
	},
	{
		id: 'e4ad4d6e-a9c2-4c7c-9245-15bf39b6be7b',
		email: 'nora.meijer@crimson.app',
		first_name: 'Nora',
		last_name: 'Meijer',
		role_code: 'employee',
		status: 'pending',
		email_verified_at: null,
		last_login_at: null,
		created_at: '2026-04-22T10:00:00Z',
		updated_at: '2026-04-22T10:00:00Z'
	},
	{
		id: '7466dfa5-9caa-4116-a97f-6deacbfef6ef',
		email: 'youssef.hassan@crimson.app',
		first_name: 'Youssef',
		last_name: 'Hassan',
		address: 'Alexandria, Egypt',
		role_code: 'admin',
		status: 'active',
		email_verified_at: '2026-02-28T09:15:00Z',
		last_login_at: '2026-04-24T05:55:00Z',
		created_at: '2026-02-28T09:15:00Z',
		updated_at: '2026-04-24T05:55:00Z'
	},
	{
		id: '923d40dc-baf7-412f-8829-c2e3b2436876',
		email: 'sara.nabil@crimson.app',
		first_name: 'Sara',
		last_name: 'Nabil',
		role_code: 'employee',
		status: 'disabled',
		email_verified_at: '2026-04-02T13:00:00Z',
		last_login_at: '2026-04-10T15:12:00Z',
		created_at: '2026-04-02T13:00:00Z',
		updated_at: '2026-04-10T15:12:00Z'
	}
];

const PAGE_SIZE = 5;

function clamp(value: number, minimum: number, maximum: number) {
	return Math.min(Math.max(value, minimum), maximum);
}

function normalizeFilter(value: string | null): UserFilter {
	if (value === 'active' || value === 'pending' || value === 'disabled' || value === 'admins') {
		return value;
	}

	return 'all';
}

export const load: PageLoad = async ({ url }) => {
	const search = url.searchParams.get('search')?.trim() ?? '';
	const filter = normalizeFilter(url.searchParams.get('filter'));
	const requestedPage = Number(url.searchParams.get('page') ?? '1');

	const filteredUsers = MOCK_USERS.filter((user) => {
		const matchesFilter =
			filter === 'all' ||
			(filter === 'active' && user.status === 'active') ||
			(filter === 'pending' && user.status === 'pending') ||
			(filter === 'disabled' && user.status === 'disabled') ||
			(filter === 'admins' && user.role_code === 'admin');

		if (!matchesFilter) {
			return false;
		}

		if (!search) {
			return true;
		}

		const searchLower = search.toLowerCase();
		const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();

		return (
			user.first_name.toLowerCase().includes(searchLower) ||
			user.last_name.toLowerCase().includes(searchLower) ||
			fullName.includes(searchLower)
		);
	});

	const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
	const page = Number.isFinite(requestedPage) ? clamp(Math.floor(requestedPage), 1, totalPages) : 1;

	const response: UsersResponse = {
		items: filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
		meta: {
			page,
			per_page: PAGE_SIZE,
			total: filteredUsers.length,
			total_pages: totalPages,
			has_previous_page: page > 1,
			has_next_page: page < totalPages
		}
	};

	const summary: UserSummary = {
		totalMembers: MOCK_USERS.length,
		adminCount: MOCK_USERS.filter((user) => user.role_code === 'admin').length,
		pendingCount: MOCK_USERS.filter((user) => user.status === 'pending').length,
		disabledCount: MOCK_USERS.filter((user) => user.status === 'disabled').length
	};

	return {
		...response,
		summary,
		query: {
			search,
			filter
		} satisfies UsersQueryState
	};
};
