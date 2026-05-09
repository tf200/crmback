export type AuthSessionStatus = 'booting' | 'authenticated' | 'anonymous';

export type AuthSessionUser = {
	readonly id: string;
	readonly email: string;
	readonly name?: string | null;
	readonly role?: string | null;
	readonly [key: string]: unknown;
};

export type AuthSessionState = {
	status: AuthSessionStatus;
	user: AuthSessionUser | null;
	accessToken: string | null;
	accessTokenExpiresAt: number | null;
	lastError: string | null;
};

export const session = $state<AuthSessionState>({
	status: 'booting',
	user: null,
	accessToken: null,
	accessTokenExpiresAt: null,
	lastError: null
});
