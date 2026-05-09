export interface WorkLogInterval {
	id: string;
	start_time: string;
	end_time: string;
	created_at: string;
}

export interface EmployeeWorkLog {
	id: string;
	work_date: string;
	notes: string | null;
	intervals: WorkLogInterval[];
	created_at: string;
	updated_at: string;
}

export interface SoldContractCustomer {
	id: string;
	bsn: string;
	full_name: string;
	phone_number: string | null;
	email: string;
}

export interface SoldContract {
	id: string;
	sold_at: string;
	provider_name: string;
	plan_name: string;
	notes: string | null;
	customer: SoldContractCustomer;
}

export interface AdminDailyWorkLogsEmployeeItem {
	employee_id: string;
	first_name: string;
	last_name: string;
	work_logs: EmployeeWorkLog[];
	sold_contracts: SoldContract[];
}

export interface AdminDailyWorkLogsResponse {
	day: string;
	items: AdminDailyWorkLogsEmployeeItem[];
}

export interface AdminDailyWorkLogsQuery {
	day: string;
	search: string;
}

export interface DailyActivityInterval {
	id: string;
	startTime: string;
	endTime: string;
	createdAt: string;
	minutes: number;
}

export interface DailyActivitySale {
	id: string;
	soldAt: string;
	providerName: string;
	planName: string;
	notes: string | null;
	customer: SoldContractCustomer;
}

export interface DailyActivityEmployee {
	id: string;
	fullName: string;
	initials: string;
}

export interface DailyActivityItem {
	id: string;
	employee: DailyActivityEmployee;
	workLogs: EmployeeWorkLog[];
	intervals: DailyActivityInterval[];
	totalMinutes: number;
	sales: DailyActivitySale[];
	notes: string[];
}

export interface WorkEntriesSummary {
	employeeCount: number;
	totalMinutes: number;
	totalSales: number;
}

export interface WorkEntriesPageData {
	today: string;
	selectedDay: string;
	search: string;
	query: AdminDailyWorkLogsQuery;
	workLogs: AdminDailyWorkLogsResponse | EmployeeDailyWorkLogsResponse;
	activities: DailyActivityItem[];
	summary: WorkEntriesSummary;
	isEmployee?: boolean;
}

export interface EmployeeDailyWorkLogsResponse {
	day: string;
	work_logs: EmployeeWorkLog[];
}
