export type Role = 'admin' | 'employee';

export type AuthUser = {
	id: string;
	email: string;
	first_name: string;
	last_name: string;
	address: string | null;
	phone_number: string | null;
	role_code: string;
	status: string;
	email_verified_at: string | null;
	last_login_at: string | null;
	created_at: string;
	updated_at: string;
};

export type LoginRequest = {
	email: string;
	password: string;
};

export type RefreshRequest = {
	refresh_token: string;
};

export type AuthResponse = {
	access_token: string;
	refresh_token: string;
	token_type: string;
	access_expires_in: number;
	refresh_expires_in: number;
	user: AuthUser;
};

export type AuthStatus = 'booting' | 'anonymous' | 'authenticated';

export type AuthValidationError = {
	field: 'email' | 'password' | 'general';
	message: string;
	code?: string;
};
