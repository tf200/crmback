export type UserRole = 'admin' | 'employee' | string;
export type UserStatus = 'Active' | 'Inactive' | 'Suspended';

export interface UserRecord {
	id: string;
	email: string;
	first_name: string;
	last_name: string;
	address: string | null;
	phone_number: string | null;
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

export interface ListUsersQuery {
	page: number;
	per_page: number;
	search: string;
}

export interface UsersPageData extends UsersResponse {
	query: ListUsersQuery;
	error: string | null;
}
