import { redirect } from '@sveltejs/kit';

import { authService } from '$lib/auth/service';

import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
	await authService.bootstrap();

	if (authService.isAuthenticated()) {
		const redirectParam = url.searchParams.get('redirect');
		const target = redirectParam && redirectParam.startsWith('/') ? redirectParam : '/dashboard';
		throw redirect(302, target);
	}

	return {
		title: 'Login',
		redirectTo: url.searchParams.get('redirect')
	};
};
