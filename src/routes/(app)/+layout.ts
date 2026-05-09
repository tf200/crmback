import { redirect } from '@sveltejs/kit';

import { authService } from '$lib/auth/service';

import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ url }) => {
	await authService.bootstrap();

	if (!authService.isAuthenticated()) {
		const redirectTo = `${url.pathname}${url.search}`;
		throw redirect(302, `/login?redirect=${encodeURIComponent(redirectTo)}`);
	}

	return {
		authenticatedUser: authService.getAuthenticatedUser()
	};
};
