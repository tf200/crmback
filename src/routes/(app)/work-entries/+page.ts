import { getAdminDailyWorkLogs, getMyDailyWorkLogs } from '$lib/work-logs/api';
import {
	getWorkEntriesSummary,
	toDailyActivityItems,
	toEmployeeActivityItem
} from '$lib/work-logs/transform';
import { authService } from '$lib/auth/service';

import type { PageLoad } from './$types';
import type {
	AdminDailyWorkLogsQuery,
	AdminDailyWorkLogsResponse,
	EmployeeDailyWorkLogsResponse,
	WorkEntriesPageData,
	DailyActivityItem,
	WorkEntriesSummary
} from '$lib/work-logs/types';

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const getTodayLocalDate = (): string => {
	const now = new Date();
	const year = now.getFullYear();
	const month = String(now.getMonth() + 1).padStart(2, '0');
	const day = String(now.getDate()).padStart(2, '0');

	return `${year}-${month}-${day}`;
};

const isValidIsoDate = (value: string | null): value is string => {
	if (!value || !ISO_DATE_PATTERN.test(value)) {
		return false;
	}

	const [year, month, day] = value.split('-').map((segment) => Number.parseInt(segment, 10));
	const parsed = new Date(year, month - 1, day);

	return (
		!Number.isNaN(parsed.getTime()) &&
		parsed.getFullYear() === year &&
		parsed.getMonth() === month - 1 &&
		parsed.getDate() === day
	);
};

const normalizeQuery = (url: URL): AdminDailyWorkLogsQuery => ({
	day: isValidIsoDate(url.searchParams.get('day'))
		? url.searchParams.get('day')!
		: getTodayLocalDate(),
	search: url.searchParams.get('search')?.trim() ?? ''
});

export const load: PageLoad = async ({ url, fetch }) => {
	const selectedDay = isValidIsoDate(url.searchParams.get('day'))
		? url.searchParams.get('day')!
		: getTodayLocalDate();
	const query = normalizeQuery(url);

	const user = authService.getAuthenticatedUser();
	const isEmployee = user?.role_code === 'employee';

	// Employee and admin use different endpoints — only fetch what we need
	let activities: DailyActivityItem[];
	let summary: WorkEntriesSummary;
	let workLogs: AdminDailyWorkLogsResponse | EmployeeDailyWorkLogsResponse;

	if (isEmployee && user) {
		// Employee: fetch only their own logs
		const myWorkLogs = await getMyDailyWorkLogs(selectedDay, fetch);
		const activity = toEmployeeActivityItem(
			user.id,
			user.first_name,
			user.last_name,
			myWorkLogs.work_logs
		);
		activities = [activity];
		summary = {
			employeeCount: 1,
			totalMinutes: activity.totalMinutes,
			totalSales: 0
		};
		workLogs = myWorkLogs;
	} else {
		// Admin: fetch all employees' logs
		const adminWorkLogs = await getAdminDailyWorkLogs(query, fetch);
		activities = toDailyActivityItems(adminWorkLogs.items);
		summary = getWorkEntriesSummary(activities);
		workLogs = adminWorkLogs;
	}

	const data: WorkEntriesPageData = {
		today: getTodayLocalDate(),
		selectedDay: workLogs.day,
		search: query.search,
		query,
		workLogs,
		activities,
		summary,
		isEmployee
	};

	return data;
};
