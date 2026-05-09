import * as publicEnv from '$env/static/public';

const resolvedBaseUrl = (publicEnv as Record<string, string | undefined>).PUBLIC_API_BASE_URL ?? '';
const normalizedBaseUrl = resolvedBaseUrl.trim().replace(/\/+$/, '');

export const API_BASE_URL = normalizedBaseUrl;

/**
 * Builds an API endpoint URL while supporting same-origin fallback when
 * PUBLIC_API_BASE_URL is not configured.
 */
export const buildApiUrl = (path: string): string => {
	const normalizedPath = path.startsWith('/') ? path : `/${path}`;

	if (!API_BASE_URL) {
		return normalizedPath;
	}

	return `${API_BASE_URL}${normalizedPath}`;
};
