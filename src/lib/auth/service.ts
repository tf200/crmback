import * as sharedSessionModule from './session.svelte';
import { AuthApiError, loginRequest, logoutRequest, refreshRequest } from './api';
import { clearRefreshToken, getRefreshToken, setRefreshToken } from './storage';

import type { AuthResponse, AuthStatus, AuthUser, LoginRequest } from './types';

const ACCESS_TOKEN_REFRESH_THRESHOLD_MS = 60_000;

type InternalAuthState = {
	status: AuthStatus;
	user: AuthUser | null;
	accessToken: string | null;
	accessTokenExpiresAt: number | null;
	lastError: string | null;
	bootstrapPromise: Promise<void> | null;
};

const state: InternalAuthState = {
	status: 'booting',
	user: null,
	accessToken: null,
	accessTokenExpiresAt: null,
	lastError: null,
	bootstrapPromise: null
};

let refreshInFlight: Promise<string | null> | null = null;

const sharedSession = sharedSessionModule as unknown as Record<string, unknown>;

const maybeWriteSharedState = (): void => {
	const candidates = ['authSession', 'authState', 'session'];

	for (const key of candidates) {
		const target = sharedSession[key];
		if (typeof target !== 'object' || target === null) {
			continue;
		}

		const mutableTarget = target as Record<string, unknown>;
		mutableTarget.status = state.status;
		mutableTarget.user = state.user;
		mutableTarget.accessToken = state.accessToken;
		mutableTarget.accessTokenExpiresAt = state.accessTokenExpiresAt;
		mutableTarget.lastError = state.lastError;
	}
};

const isTokenFresh = (): boolean => {
	if (!state.accessToken || !state.accessTokenExpiresAt) {
		return false;
	}

	return Date.now() + ACCESS_TOKEN_REFRESH_THRESHOLD_MS < state.accessTokenExpiresAt;
};

const resolveAccessTokenExpiry = (response: AuthResponse): number | null => {
	if (
		typeof response.access_expires_in === 'number' &&
		Number.isFinite(response.access_expires_in)
	) {
		return Date.now() + response.access_expires_in * 1000;
	}

	return null;
};

const applyAuthResponse = (response: AuthResponse): void => {
	state.status = 'authenticated';
	state.accessToken = response.access_token;
	state.accessTokenExpiresAt = resolveAccessTokenExpiry(response);
	state.user = response.user;
	state.lastError = null;
	setRefreshToken(response.refresh_token);
	maybeWriteSharedState();
};

const applyAnonymousState = (): void => {
	state.status = 'anonymous';
	state.user = null;
	state.accessToken = null;
	state.accessTokenExpiresAt = null;
	state.lastError = null;
	maybeWriteSharedState();
};

const applyErrorState = (message: string | null): void => {
	state.lastError = message;
	maybeWriteSharedState();
};

const ensureBootstrap = async (): Promise<void> => {
	if (state.bootstrapPromise) {
		await state.bootstrapPromise;
		return;
	}

	state.bootstrapPromise = (async () => {
		const refreshToken = getRefreshToken();
		if (!refreshToken) {
			applyAnonymousState();
			return;
		}

		try {
			await authService.refresh();
		} catch (error) {
			const message = error instanceof Error ? error.message : null;
			applyErrorState(message);
			applyAnonymousState();
		}
	})();

	try {
		await state.bootstrapPromise;
	} finally {
		state.bootstrapPromise = null;
	}
};

export const authService = {
	bootstrap: async (): Promise<void> => {
		await ensureBootstrap();
	},

	login: async (credentials: LoginRequest): Promise<AuthResponse> => {
		const response = await loginRequest(credentials);
		applyAuthResponse(response);
		return response;
	},

	refresh: async (): Promise<string | null> => {
		if (refreshInFlight) {
			return refreshInFlight;
		}

		refreshInFlight = (async () => {
			const refreshToken = getRefreshToken();
			if (!refreshToken) {
				applyAnonymousState();
				return null;
			}

			try {
				const response = await refreshRequest({ refresh_token: refreshToken });
				applyAuthResponse(response);
				return response.access_token;
			} catch (error) {
				if (error instanceof AuthApiError && error.status === 401) {
					applyErrorState(error.message);
					authService.clearSession();
					return null;
				}

				applyErrorState(error instanceof Error ? error.message : null);

				throw error;
			}
		})();

		try {
			return await refreshInFlight;
		} finally {
			refreshInFlight = null;
		}
	},

	ensureValidAccessToken: async (): Promise<string | null> => {
		if (isTokenFresh()) {
			return state.accessToken;
		}

		return authService.refresh();
	},

	logout: async (): Promise<void> => {
		const refreshToken = getRefreshToken();

		// Always clear local state regardless of API outcome
		const clearLocal = (): void => {
			clearRefreshToken();
			applyAnonymousState();
		};

		if (!refreshToken) {
			clearLocal();
			return;
		}

		try {
			await logoutRequest({ refresh_token: refreshToken });
		} catch (error) {
			// 401 means token was already invalid — treat as success
			if (error instanceof AuthApiError && error.status === 401) {
				clearLocal();
				return;
			}

			// For other errors, still clear local state but re-throw
			// so the caller can show feedback
			clearLocal();
			throw error;
		}

		clearLocal();
	},

	clearSession: (): void => {
		clearRefreshToken();
		applyAnonymousState();
	},

	getAuthenticatedUser: (): AuthUser | null => {
		return state.status === 'authenticated' ? state.user : null;
	},

	isAuthenticated: (): boolean => state.status === 'authenticated' && Boolean(state.accessToken)
};
