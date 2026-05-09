import { buildApiUrl } from '$lib/config/api';

import type { AuthResponse, LoginRequest, RefreshRequest } from './types';

type JsonObject = Record<string, unknown>;

const isRecord = (value: unknown): value is JsonObject =>
	typeof value === 'object' && value !== null;

const parseJsonSafely = async (response: Response): Promise<unknown | null> => {
	try {
		return await response.json();
	} catch {
		return null;
	}
};

const getMessageFromBody = (body: unknown): string | undefined => {
	if (!isRecord(body)) {
		return undefined;
	}

	const message = body.message;
	if (typeof message === 'string' && message.trim().length > 0) {
		return message;
	}

	const detail = body.detail;
	if (typeof detail === 'string' && detail.trim().length > 0) {
		return detail;
	}

	return undefined;
};

const getCodeFromBody = (body: unknown): string | undefined => {
	if (!isRecord(body)) {
		return undefined;
	}

	const code = body.code;
	if (typeof code === 'string' && code.trim().length > 0) {
		return code;
	}

	const error = body.error;
	if (typeof error === 'string' && error.trim().length > 0) {
		return error;
	}

	return undefined;
};

export class AuthApiError extends Error {
	public readonly status: number;
	public readonly body: unknown;
	public readonly code?: string;

	public constructor(status: number, message?: string, body?: unknown, code?: string) {
		super(message ?? `Auth API request failed with status ${status}`);
		this.name = 'AuthApiError';
		this.status = status;
		this.body = body;
		this.code = code;
	}
}

const postJson = async <TResponse>(path: string, payload: unknown): Promise<TResponse> => {
	const response = await fetch(buildApiUrl(path), {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify(payload)
	});

	const parsedBody = await parseJsonSafely(response);
	const errorCode = getCodeFromBody(parsedBody);

	if (!response.ok) {
		throw new AuthApiError(response.status, getMessageFromBody(parsedBody), parsedBody, errorCode);
	}

	if (!isRecord(parsedBody)) {
		throw new AuthApiError(
			response.status,
			'Auth API returned an invalid JSON payload.',
			parsedBody
		);
	}

	return parsedBody as TResponse;
};

export const loginRequest = (payload: LoginRequest): Promise<AuthResponse> =>
	postJson<AuthResponse>('/auth/login', payload);

export const refreshRequest = (payload: RefreshRequest): Promise<AuthResponse> =>
	postJson<AuthResponse>('/auth/refresh', payload);

/**
 * POST /auth/logout — revokes the refresh token server-side.
 * Returns true on success (204), throws AuthApiError on failure.
 */
export const logoutRequest = async (payload: RefreshRequest): Promise<boolean> => {
	const response = await fetch(buildApiUrl('/auth/logout'), {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify(payload)
	});

	if (response.status === 204) {
		return true;
	}

	const parsedBody = await parseJsonSafely(response);
	throw new AuthApiError(response.status, getMessageFromBody(parsedBody), parsedBody);
};
