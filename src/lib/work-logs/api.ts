import { authFetch } from '$lib/auth/http';
import { buildApiUrl } from '$lib/config/api';

import type {
	AdminDailyWorkLogsQuery,
	AdminDailyWorkLogsResponse,
	EmployeeDailyWorkLogsResponse
} from './types';

const ADMIN_DAILY_WORK_LOGS_PATH = '/work-logs/admin/daily';
const MY_DAILY_WORK_LOGS_PATH = '/work-logs/my-daily';

export class WorkLogsApiError extends Error {
	public readonly status: number;

	public constructor(status: number, message?: string) {
		super(message ?? `Work logs API request failed with status ${status}`);
		this.name = 'WorkLogsApiError';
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

const buildAdminDailyWorkLogsUrl = ({ day, search }: AdminDailyWorkLogsQuery): string => {
	const params = new URLSearchParams({ day });

	if (search.length > 0) {
		params.set('search', search);
	}

	return buildApiUrl(`${ADMIN_DAILY_WORK_LOGS_PATH}?${params.toString()}`);
};

export const getAdminDailyWorkLogs = async (
	query: AdminDailyWorkLogsQuery,
	fetcher?: typeof fetch
): Promise<AdminDailyWorkLogsResponse> => {
	const response = await authFetch(
		buildAdminDailyWorkLogsUrl(query),
		{
			method: 'GET',
			headers: {
				Accept: 'application/json'
			}
		},
		fetcher ? { fetcher } : undefined
	);

	if (!response.ok) {
		throw new WorkLogsApiError(response.status);
	}

	const parsedBody = await parseJsonSafely(response);

	if (!parsedBody || typeof parsedBody !== 'object') {
		throw new WorkLogsApiError(response.status, 'Work logs API returned an invalid JSON payload.');
	}

	return parsedBody as AdminDailyWorkLogsResponse;
};

const buildMyDailyWorkLogsUrl = (day: string): string => {
	const params = new URLSearchParams({ day });
	return buildApiUrl(`${MY_DAILY_WORK_LOGS_PATH}?${params.toString()}`);
};

export const getMyDailyWorkLogs = async (
	day: string,
	fetcher?: typeof fetch
): Promise<EmployeeDailyWorkLogsResponse> => {
	const response = await authFetch(
		buildMyDailyWorkLogsUrl(day),
		{
			method: 'GET',
			headers: {
				Accept: 'application/json'
			}
		},
		fetcher ? { fetcher } : undefined
	);

	if (!response.ok) {
		throw new WorkLogsApiError(response.status);
	}

	const parsedBody = await parseJsonSafely(response);

	if (!parsedBody || typeof parsedBody !== 'object') {
		throw new WorkLogsApiError(response.status, 'Work logs API returned an invalid JSON payload.');
	}

	return parsedBody as EmployeeDailyWorkLogsResponse;
};
