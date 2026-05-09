<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { Pathname, ResolvedPathname } from '$app/types';
	import * as m from '$lib/paraglide/messages.js';
	import { Panel, Button, Input, Label } from '$lib/components/ui';
	import * as authModule from '$lib/auth/service';

	type AuthService = {
		login: (credentials: { email: string; password: string }) => Promise<unknown>;
	};

	type LoginFieldErrors = {
		email: string;
		password: string;
		form: string;
	};

	type MessageFactory = (...args: never[]) => string;

	type AuthErrorLike = {
		message?: string;
		code?: string;
		status?: number;
	};

	type InternalRedirectParts = {
		pathname: Pathname;
		search: string;
		hash: string;
	};

	const authService = (
		'authService' in authModule ? authModule.authService : authModule
	) as AuthService;
	const messageCatalog = m as Record<string, unknown>;
	const DEFAULT_REDIRECT: Pathname = '/dashboard';
	const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	let email = $state('');
	let password = $state('');
	let isLoading = $state(false);
	let errors = $state<LoginFieldErrors>({
		email: '',
		password: '',
		form: ''
	});

	const redirectTo = $derived(page.url.searchParams.get('redirect') || '/dashboard');

	function message(key: string, fallback: MessageFactory) {
		const factory = messageCatalog[key];

		if (typeof factory === 'function') {
			return (factory as MessageFactory)();
		}

		return fallback();
	}

	function resetErrors() {
		errors.email = '';
		errors.password = '';
		errors.form = '';
	}

	function validate() {
		let isValid = true;
		const trimmedEmail = email.trim();

		if (!EMAIL_PATTERN.test(trimmedEmail)) {
			errors.email = message('login_error_invalid_email', m.login_error_invalid);
			isValid = false;
		}

		if (password.length < 8) {
			errors.password = message('login_error_password_min_length', m.login_error_invalid);
			isValid = false;
		}

		return isValid;
	}

	function resolveAuthError(error: unknown) {
		const authError = error as AuthErrorLike | undefined;
		const code = authError?.code?.toLowerCase();
		const normalizedMessage =
			typeof authError?.message === 'string' ? authError.message.trim().toLowerCase() : '';

		if (code === 'inactive_account' || normalizedMessage.includes('inactive')) {
			return message('login_error_inactive_account', m.login_error_invalid);
		}

		if (code === 'unauthorized' || code === 'forbidden') {
			return message('login_error_unauthorized', m.login_error_invalid);
		}

		if (
			code === 'invalid_credentials' ||
			authError?.status === 401 ||
			normalizedMessage.includes('invalid') ||
			normalizedMessage.includes('credential')
		) {
			return message('login_error_invalid_credentials', m.login_error_invalid);
		}

		if (code === 'network_error') {
			return message('login_error_network', m.login_error_invalid);
		}

		return message('login_error_generic', m.login_error_invalid);
	}

	function resolveInternalRedirect(target: string | null | undefined): InternalRedirectParts {
		if (!target?.startsWith('/')) {
			return {
				pathname: DEFAULT_REDIRECT,
				search: '',
				hash: ''
			};
		}

		try {
			const parsedTarget = new URL(target, page.url);

			if (parsedTarget.origin !== page.url.origin) {
				return {
					pathname: DEFAULT_REDIRECT,
					search: '',
					hash: ''
				};
			}

			return {
				pathname: parsedTarget.pathname as Pathname,
				search: parsedTarget.search,
				hash: parsedTarget.hash
			};
		} catch {
			return {
				pathname: DEFAULT_REDIRECT,
				search: '',
				hash: ''
			};
		}
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		resetErrors();
		email = email.trim();

		if (!validate()) {
			return;
		}

		isLoading = true;

		try {
			await authService.login({
				email,
				password
			});

			const { pathname, search, hash } = resolveInternalRedirect(redirectTo);

			await goto(`${resolve(pathname)}${search}${hash}` as ResolvedPathname, {
				replaceState: true
			});
		} catch (error) {
			errors.form = resolveAuthError(error);
		} finally {
			isLoading = false;
		}
	}
</script>

<svelte:head>
	<title>{m.login_title()} - CRM App</title>
</svelte:head>

<div
	class="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background p-4 sm:p-8"
>
	<!-- Atmospheric blurred blobs -->
	<div
		class="pointer-events-none absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-brand/10 blur-[120px]"
	></div>
	<div
		class="pointer-events-none absolute -bottom-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-accent/10 blur-[120px]"
	></div>

	<div class="relative w-full max-w-md animate-fade-in-up">
		<!-- Main Login Panel -->
		<Panel class="flex flex-col gap-8">
			<!-- Header -->
			<div class="flex flex-col gap-2 text-center">
				<h1 class="ui-title">
					{m.login_title()}
				</h1>
				<p class="text-sm font-medium text-content-muted">
					{m.login_subtitle()}
				</p>
			</div>

			<!-- Form -->
			<form class="flex flex-col gap-5" onsubmit={handleSubmit} novalidate>
				{#if errors.form}
					<div class="rounded-xl bg-danger/10 p-3 text-center text-sm font-semibold text-danger">
						{errors.form}
					</div>
				{/if}

				<div class="flex flex-col gap-2">
					<Label for="email">{m.login_email_label()}</Label>
					<Input
						aria-invalid={errors.email ? 'true' : undefined}
						id="email"
						type="email"
						placeholder={m.login_email_placeholder()}
						bind:value={email}
						disabled={isLoading}
						required
						autocomplete="email"
					/>
					{#if errors.email}
						<p class="text-sm font-medium text-danger">{errors.email}</p>
					{/if}
				</div>

				<div class="flex flex-col gap-2">
					<Label for="password">{m.login_password_label()}</Label>
					<Input
						aria-invalid={errors.password ? 'true' : undefined}
						id="password"
						type="password"
						placeholder={m.login_password_placeholder()}
						bind:value={password}
						disabled={isLoading}
						required
						autocomplete="current-password"
					/>
					{#if errors.password}
						<p class="text-sm font-medium text-danger">{errors.password}</p>
					{/if}
				</div>

				<Button type="submit" variant="primary" class="mt-4 w-full" disabled={isLoading}>
					{#if isLoading}
						<span
							class="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white"
						></span>
						{m.login_loading_button()}
					{:else}
						{m.login_submit_button()}
					{/if}
				</Button>
			</form>
		</Panel>
	</div>
</div>
