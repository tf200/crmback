import { authFetch } from '$lib/auth/http';
import { buildApiUrl } from '$lib/config/api';

import type { ListUsersQuery, UsersResponse } from './types';

const USERS_PATH = '/users';

export class UsersApiError extends Error {
	public readonly status: number;

	public constructor(status: number, message?: string) {
		super(message ?? `Users API request failed with status ${status}`);
		this.name = 'UsersApiError';
		this.status = status;
	}
}

const parseJsonSafely = async (response: Response): Promise<unknown | null> => {
	try {
		return await response.json();
	} catch {
		return null;
	}
};

const getMessageFromBody = (body: unknown): string | undefined => {
	if (!body || typeof body !== 'object') {
		return undefined;
	}

	const record = body as Record<string, unknown>;
	const message = record.message ?? record.detail ?? record.error;

	return typeof message === 'string' && message.trim().length > 0 ? message : undefined;
};

const buildListUsersUrl = ({ page, per_page, search }: ListUsersQuery): string => {
	const params = new URLSearchParams({
		page: page.toString(),
		per_page: per_page.toString()
	});

	if (search.length > 0) {
		params.set('search', search);
	}

	return buildApiUrl(`${USERS_PATH}?${params.toString()}`);
};

export const listUsers = async (
	query: ListUsersQuery,
	fetcher?: typeof fetch
): Promise<UsersResponse> => {
	const response = await authFetch(
		buildListUsersUrl(query),
		{
			method: 'GET',
			headers: {
				Accept: 'application/json'
			}
		},
		fetcher ? { fetcher } : undefined
	);

	const parsedBody = await parseJsonSafely(response);

	if (!response.ok) {
		throw new UsersApiError(response.status, getMessageFromBody(parsedBody));
	}

	if (!parsedBody || typeof parsedBody !== 'object') {
		throw new UsersApiError(response.status, 'Users API returned an invalid JSON payload.');
	}

	return parsedBody as UsersResponse;
};
