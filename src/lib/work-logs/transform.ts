import type {
	AdminDailyWorkLogsEmployeeItem,
	DailyActivityEmployee,
	DailyActivityInterval,
	DailyActivityItem,
	EmployeeWorkLog,
	WorkEntriesSummary
} from './types';

const toMinutes = (value: string): number => {
	const [hours, minutes, seconds] = value.split(':').map((segment) => Number.parseInt(segment, 10));

	if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
		return 0;
	}

	return hours * 60 + minutes + (Number.isFinite(seconds) ? Math.floor(seconds / 60) : 0);
};

const getIntervalMinutes = (startTime: string, endTime: string): number => {
	const startMinutes = toMinutes(startTime);
	const endMinutes = toMinutes(endTime);
	return Math.max(endMinutes - startMinutes, 0);
};

const getInitials = (firstName: string, lastName: string): string => {
	return `${firstName.charAt(0)}${lastName.charAt(0)}`.trim().toUpperCase();
};

const getEmployee = (item: AdminDailyWorkLogsEmployeeItem): DailyActivityEmployee => ({
	id: item.employee_id,
	fullName: `${item.first_name} ${item.last_name}`.trim(),
	initials: getInitials(item.first_name, item.last_name)
});

export const toDailyActivityItems = (
	items: AdminDailyWorkLogsEmployeeItem[]
): DailyActivityItem[] => {
	return items.map((item) => {
		const intervals: DailyActivityInterval[] = item.work_logs.flatMap((workLog) =>
			workLog.intervals.map((interval) => ({
				id: interval.id,
				startTime: interval.start_time,
				endTime: interval.end_time,
				createdAt: interval.created_at,
				minutes: getIntervalMinutes(interval.start_time, interval.end_time)
			}))
		);

		const notes = item.work_logs
			.map((workLog) => workLog.notes?.trim() ?? '')
			.filter((note) => note.length > 0);

		return {
			id: item.employee_id,
			employee: getEmployee(item),
			workLogs: item.work_logs,
			intervals,
			totalMinutes: intervals.reduce((sum, interval) => sum + interval.minutes, 0),
			sales: item.sold_contracts.map((contract) => ({
				id: contract.id,
				soldAt: contract.sold_at,
				providerName: contract.provider_name,
				planName: contract.plan_name,
				notes: contract.notes,
				customer: contract.customer
			})),
			notes
		};
	});
};

export const getWorkEntriesSummary = (activities: DailyActivityItem[]): WorkEntriesSummary => ({
	employeeCount: activities.length,
	totalMinutes: activities.reduce((sum, activity) => sum + activity.totalMinutes, 0),
	totalSales: activities.reduce((sum, activity) => sum + activity.sales.length, 0)
});

export const toEmployeeActivityItem = (
	employeeId: string,
	firstName: string,
	lastName: string,
	workLogs: EmployeeWorkLog[]
): DailyActivityItem => {
	const intervals: DailyActivityInterval[] = workLogs.flatMap((workLog) =>
		workLog.intervals.map((interval) => ({
			id: interval.id,
			startTime: interval.start_time,
			endTime: interval.end_time,
			createdAt: interval.created_at,
			minutes: getIntervalMinutes(interval.start_time, interval.end_time)
		}))
	);

	const notes = workLogs
		.map((workLog) => workLog.notes?.trim() ?? '')
		.filter((note) => note.length > 0);

	return {
		id: employeeId,
		employee: {
			id: employeeId,
			fullName: `${firstName} ${lastName}`.trim(),
			initials: getInitials(firstName, lastName)
		},
		workLogs,
		intervals,
		totalMinutes: intervals.reduce((sum, interval) => sum + interval.minutes, 0),
		sales: [],
		notes
	};
};
