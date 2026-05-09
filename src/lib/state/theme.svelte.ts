export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'crm-theme';

const themeOrder: ThemePreference[] = ['light', 'dark', 'system'];

export const themeState = $state({
	preference: 'system' as ThemePreference,
	resolved: 'light' as ResolvedTheme
});

let mediaQuery: MediaQueryList | null = null;
let initialized = false;

function isThemePreference(value: string | null): value is ThemePreference {
	return value === 'light' || value === 'dark' || value === 'system';
}

function getSystemTheme(): ResolvedTheme {
	if (typeof window === 'undefined') {
		return 'light';
	}

	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: ResolvedTheme, preference: ThemePreference) {
	if (typeof document === 'undefined') {
		return;
	}

	const root = document.documentElement;

	root.classList.remove('light', 'dark');
	root.classList.add(theme);
	root.dataset.theme = theme;
	root.dataset.themePreference = preference;
}

function resolveTheme(preference: ThemePreference): ResolvedTheme {
	return preference === 'system' ? getSystemTheme() : preference;
}

function persistThemePreference(preference: ThemePreference) {
	if (typeof window === 'undefined') {
		return;
	}

	try {
		window.localStorage.setItem(THEME_STORAGE_KEY, preference);
	} catch {
		// Ignore storage access failures.
	}
}

function syncResolvedTheme() {
	const resolved = resolveTheme(themeState.preference);

	themeState.resolved = resolved;
	applyTheme(resolved, themeState.preference);
}

function handleSystemThemeChange() {
	if (themeState.preference === 'system') {
		syncResolvedTheme();
	}
}

function ensureSystemListener() {
	if (typeof window === 'undefined' || mediaQuery) {
		return;
	}

	mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
	mediaQuery.addEventListener('change', handleSystemThemeChange);
}

export function initializeTheme() {
	if (typeof window === 'undefined') {
		return;
	}

	ensureSystemListener();

	if (!initialized) {
		try {
			const savedPreference = window.localStorage.getItem(THEME_STORAGE_KEY);

			if (isThemePreference(savedPreference)) {
				themeState.preference = savedPreference;
			}
		} catch {
			// Ignore storage access failures.
		}

		initialized = true;
	}

	syncResolvedTheme();
}

export function setThemePreference(preference: ThemePreference) {
	themeState.preference = preference;
	persistThemePreference(preference);
	syncResolvedTheme();
}

export function cycleThemePreference() {
	const currentIndex = themeOrder.indexOf(themeState.preference);
	const nextIndex = (currentIndex + 1) % themeOrder.length;

	setThemePreference(themeOrder[nextIndex]);
}

export function getNextThemePreference(preference: ThemePreference): ThemePreference {
	const currentIndex = themeOrder.indexOf(preference);
	return themeOrder[(currentIndex + 1) % themeOrder.length];
}

if (typeof window !== 'undefined') {
	initializeTheme();
}
