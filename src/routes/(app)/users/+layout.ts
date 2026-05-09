import { requireRole } from '$lib/auth/guard';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = () => {
	// Only admins can access the users section
	requireRole('admin');
};
