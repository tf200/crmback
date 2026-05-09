import { authService } from './service';
import { hasRole } from './roles';
import type { AuthUser, Role } from './types';
import { redirect } from '@sveltejs/kit';

/**
 * Imperative role gate for use in +layout.ts / +page.ts load functions.
 * Throws redirect(302) if the authenticated user lacks the required role.
 * Returns the user for convenience.
 */
export function requireRole(
	roles: Role | readonly Role[],
	options?: { match?: 'any' | 'all'; redirectTo?: string }
): AuthUser {
	const user = authService.getAuthenticatedUser();

	if (!user || !hasRole(user, roles, options)) {
		throw redirect(302, options?.redirectTo ?? '/dashboard');
	}

	return user;
}
