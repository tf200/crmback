const REFRESH_TOKEN_KEY = 'auth.refresh_token';

const isBrowser = (): boolean => typeof window !== 'undefined';

const safeLocalStorage = (): Storage | null => {
	if (!isBrowser()) {
		return null;
	}

	try {
		return window.localStorage;
	} catch {
		return null;
	}
};

const normalizeStoredToken = (value: string | null): string | null => {
	if (typeof value !== 'string') {
		return null;
	}

	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : null;
};

export const getRefreshToken = (): string | null => {
	const storage = safeLocalStorage();
	if (!storage) {
		return null;
	}

	return normalizeStoredToken(storage.getItem(REFRESH_TOKEN_KEY));
};

export const setRefreshToken = (refreshToken: string): void => {
	const storage = safeLocalStorage();
	if (!storage) {
		return;
	}

	const normalized = normalizeStoredToken(refreshToken);
	if (!normalized) {
		storage.removeItem(REFRESH_TOKEN_KEY);
		return;
	}

	storage.setItem(REFRESH_TOKEN_KEY, normalized);
};

export const clearRefreshToken = (): void => {
	const storage = safeLocalStorage();
	if (!storage) {
		return;
	}

	storage.removeItem(REFRESH_TOKEN_KEY);
};
