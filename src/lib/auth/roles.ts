import type { AuthUser, Role } from './types';

type RoleMatchMode = 'any' | 'all';

/**
 * Check if a user has at least one (or all) of the required roles.
 * Works with both AuthUser and the lighter session user shape.
 */
export function hasRole(
	user: Pick<AuthUser, 'role_code'> | { role?: string | null } | null | undefined,
	roles: Role | readonly Role[],
	options?: { match?: RoleMatchMode }
): boolean {
	if (!user) return false;

	const roleCode = 'role_code' in user ? user.role_code : user.role;
	if (!roleCode) return false;

	const required = Array.isArray(roles) ? roles : [roles];
	if (required.length === 0) return true; // No restriction

	const mode = options?.match ?? 'any';
	return mode === 'all'
		? required.every((r) => r === roleCode)
		: required.some((r) => r === roleCode);
}
