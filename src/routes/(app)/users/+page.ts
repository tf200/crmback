import { listUsers } from '$lib/users/api';

import type { PageLoad } from './$types';
import type { UsersPageData } from '$lib/users/types';

const PAGE_SIZE = 20;

function clamp(value: number, minimum: number, maximum: number) {
	return Math.min(Math.max(value, minimum), maximum);
}

export const load: PageLoad = async ({ url, fetch }) => {
	const search = url.searchParams.get('search')?.trim() ?? '';
	const requestedPage = Number(url.searchParams.get('page') ?? '1');
	const requestedPerPage = Number(url.searchParams.get('per_page') ?? PAGE_SIZE.toString());
	const page = Number.isFinite(requestedPage) ? Math.max(1, Math.floor(requestedPage)) : 1;
	const per_page = Number.isFinite(requestedPerPage)
		? clamp(Math.floor(requestedPerPage), 1, 100)
		: PAGE_SIZE;
	const query = { page, per_page, search };

	try {
		const response = await listUsers(query, fetch);

		return {
			...response,
			query,
			error: null
		} satisfies UsersPageData;
	} catch (error) {
		return {
			items: [],
			meta: {
				page,
				per_page,
				total: 0,
				total_pages: 1,
				has_previous_page: false,
				has_next_page: false
			},
			query,
			error: error instanceof Error ? error.message : 'Unable to load users.'
		} satisfies UsersPageData;
	}
};
