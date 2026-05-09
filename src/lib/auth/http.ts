import { authService } from './service';

export type AuthFetchOptions = {
	/**
	 * Whether to attach bearer auth and refresh when needed.
	 * Defaults to true.
	 */
	requiresAuth?: boolean;
	/**
	 * When true (default), retries once after a 401 by refreshing token.
	 */
	retryOnUnauthorized?: boolean;
	/**
	 * Override fetch implementation for tests.
	 */
	fetcher?: typeof fetch;
};

const withBearer = (headers: Headers, token: string): Headers => {
	const next = new Headers(headers);
	next.set('Authorization', `Bearer ${token}`);
	return next;
};

export const authFetch = async (
	input: RequestInfo | URL,
	init: RequestInit = {},
	options: AuthFetchOptions = {}
): Promise<Response> => {
	const { requiresAuth = true, retryOnUnauthorized = true, fetcher = fetch } = options;

	if (!requiresAuth) {
		return fetcher(input, init);
	}

	const token = await authService.ensureValidAccessToken();
	if (!token) {
		return fetcher(input, init);
	}

	const initialHeaders = withBearer(new Headers(init.headers), token);
	const initialResponse = await fetcher(input, {
		...init,
		headers: initialHeaders
	});

	if (initialResponse.status !== 401 || !retryOnUnauthorized) {
		return initialResponse;
	}

	const refreshedToken = await authService.refresh();
	if (!refreshedToken) {
		return initialResponse;
	}

	const retryHeaders = withBearer(new Headers(init.headers), refreshedToken);
	return fetcher(input, {
		...init,
		headers: retryHeaders
	});
};
