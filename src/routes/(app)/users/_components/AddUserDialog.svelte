<script lang="ts">
	import { Button, Dialog, Input, Label, Select } from '$lib/components/ui';
	import * as m from '$lib/paraglide/messages.js';
	import ChevronDown from 'lucide-svelte/icons/chevron-down';
	import Sparkles from 'lucide-svelte/icons/sparkles';
	import UserPlus from 'lucide-svelte/icons/user-plus';
	import X from 'lucide-svelte/icons/x';

	type RoleCode = 'admin' | 'employee';
	type FieldName = keyof AddUserForm;

	type AddUserForm = {
		email: string;
		password: string;
		first_name: string;
		last_name: string;
		address: string;
		phone_number: string;
		role_code: RoleCode;
	};

	const initialForm: AddUserForm = {
		email: '',
		password: '',
		first_name: '',
		last_name: '',
		address: '',
		phone_number: '',
		role_code: 'employee'
	};

	const id = $props.id();

	let open = $state(false);
	let form = $state<AddUserForm>({ ...initialForm });
	let errors = $state<Partial<Record<FieldName, string>>>({});
	let hasValidated = $state(false);

	let roleOptions = $derived([
		{ value: 'admin' as const, label: m.users_role_admin() },
		{ value: 'employee' as const, label: m.users_role_employee() }
	]);
	let selectedRoleLabel = $derived(
		roleOptions.find((option) => option.value === form.role_code)?.label ??
			m.users_add_role_placeholder()
	);

	function resetForm() {
		form = { ...initialForm };
		errors = {};
		hasValidated = false;
	}

	function closeDialog() {
		open = false;
		resetForm();
	}

	function validateField(field: FieldName) {
		const nextErrors = { ...errors };
		const rawValue = form[field];
		const value = form[field].trim();

		delete nextErrors[field];

		if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
			nextErrors.email = m.users_add_error_email();
		} else if (field === 'password' && value.length < 8) {
			nextErrors.password = m.users_add_error_password();
		} else if ((field === 'first_name' || field === 'last_name') && value.length === 0) {
			nextErrors[field] = m.users_add_error_required();
		} else if (
			(field === 'address' || field === 'phone_number') &&
			rawValue.length > 0 &&
			value.length === 0
		) {
			nextErrors[field] = m.users_add_error_optional_empty();
		} else if (field === 'role_code' && !['admin', 'employee'].includes(form.role_code)) {
			nextErrors.role_code = m.users_add_error_role();
		}

		errors = nextErrors;
		return !nextErrors[field];
	}

	function validateForm() {
		const fields: FieldName[] = [
			'email',
			'password',
			'first_name',
			'last_name',
			'address',
			'phone_number',
			'role_code'
		];

		let isValid = true;
		for (const field of fields) {
			isValid = validateField(field) && isValid;
		}

		return isValid;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		hasValidated = validateForm();
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger class="self-start lg:self-auto">
		<UserPlus size={18} strokeWidth={2.5} />
		{m.users_primary_cta()}
	</Dialog.Trigger>

	<Dialog.Content class="max-w-4xl">
		<div
			class="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-red-600/20 blur-[110px]"
		></div>
		<div
			class="pointer-events-none absolute -bottom-36 -left-20 h-72 w-72 rounded-full bg-orange-500/15 blur-[120px]"
		></div>

		<form class="relative flex max-h-[min(92vh,52rem)] flex-col" onsubmit={handleSubmit} novalidate>
			<div
				class="flex items-start justify-between gap-4 border-b border-black/5 px-6 py-6 dark:border-white/10"
			>
				<div class="flex items-start gap-4">
					<div
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.6rem] bg-brand text-white shadow-brand-glow"
					>
						<Sparkles size={24} strokeWidth={2.4} />
					</div>
					<div>
						<p class="text-[10px] font-bold tracking-[0.2em] text-brand uppercase">
							{m.users_add_kicker()}
						</p>
						<Dialog.Title class="mt-2">{m.users_add_title()}</Dialog.Title>
						<Dialog.Description class="mt-2 max-w-2xl">
							{m.users_add_description()}
						</Dialog.Description>
					</div>
				</div>

				<Dialog.Close type="button" aria-label={m.dialog_close()} onclick={resetForm}>
					<X size={20} strokeWidth={2.5} />
				</Dialog.Close>
			</div>

			<div class="overflow-y-auto px-6 py-6">
				<div class="grid gap-5 md:grid-cols-2">
					<div class="space-y-2">
						<Label for={`${id}-first-name`}>{m.users_add_first_name_label()}</Label>
						<Input
							id={`${id}-first-name`}
							name="first_name"
							autocomplete="given-name"
							bind:value={form.first_name}
							placeholder={m.users_add_first_name_placeholder()}
							required
							aria-invalid={errors.first_name ? 'true' : undefined}
							aria-describedby={errors.first_name ? `${id}-first-name-error` : undefined}
							onblur={() => validateField('first_name')}
						/>
						{#if errors.first_name}
							<p
								id={`${id}-first-name-error`}
								class="text-xs font-semibold text-red-500"
								role="alert"
							>
								{errors.first_name}
							</p>
						{/if}
					</div>

					<div class="space-y-2">
						<Label for={`${id}-last-name`}>{m.users_add_last_name_label()}</Label>
						<Input
							id={`${id}-last-name`}
							name="last_name"
							autocomplete="family-name"
							bind:value={form.last_name}
							placeholder={m.users_add_last_name_placeholder()}
							required
							aria-invalid={errors.last_name ? 'true' : undefined}
							aria-describedby={errors.last_name ? `${id}-last-name-error` : undefined}
							onblur={() => validateField('last_name')}
						/>
						{#if errors.last_name}
							<p
								id={`${id}-last-name-error`}
								class="text-xs font-semibold text-red-500"
								role="alert"
							>
								{errors.last_name}
							</p>
						{/if}
					</div>

					<div class="space-y-2">
						<Label for={`${id}-email`}>{m.users_add_email_label()}</Label>
						<Input
							id={`${id}-email`}
							name="email"
							type="email"
							autocomplete="email"
							bind:value={form.email}
							placeholder={m.users_add_email_placeholder()}
							required
							aria-invalid={errors.email ? 'true' : undefined}
							aria-describedby={errors.email ? `${id}-email-error` : undefined}
							onblur={() => validateField('email')}
						/>
						{#if errors.email}
							<p id={`${id}-email-error`} class="text-xs font-semibold text-red-500" role="alert">
								{errors.email}
							</p>
						{/if}
					</div>

					<div class="space-y-2">
						<Label for={`${id}-password`}>{m.users_add_password_label()}</Label>
						<Input
							id={`${id}-password`}
							name="password"
							type="password"
							autocomplete="new-password"
							bind:value={form.password}
							placeholder={m.users_add_password_placeholder()}
							minlength={8}
							required
							aria-invalid={errors.password ? 'true' : undefined}
							aria-describedby={errors.password ? `${id}-password-error` : undefined}
							onblur={() => validateField('password')}
						/>
						{#if errors.password}
							<p
								id={`${id}-password-error`}
								class="text-xs font-semibold text-red-500"
								role="alert"
							>
								{errors.password}
							</p>
						{/if}
					</div>

					<div class="space-y-2 md:col-span-2">
						<Label for={`${id}-address`}>{m.users_add_address_label()}</Label>
						<Input
							id={`${id}-address`}
							name="address"
							autocomplete="street-address"
							bind:value={form.address}
							placeholder={m.users_add_address_placeholder()}
							aria-invalid={errors.address ? 'true' : undefined}
							aria-describedby={errors.address ? `${id}-address-error` : undefined}
							onblur={() => validateField('address')}
						/>
						{#if errors.address}
							<p id={`${id}-address-error`} class="text-xs font-semibold text-red-500" role="alert">
								{errors.address}
							</p>
						{/if}
					</div>

					<div class="space-y-2">
						<Label for={`${id}-phone-number`}>{m.users_add_phone_label()}</Label>
						<Input
							id={`${id}-phone-number`}
							name="phone_number"
							type="tel"
							autocomplete="tel"
							bind:value={form.phone_number}
							placeholder={m.users_add_phone_placeholder()}
							aria-invalid={errors.phone_number ? 'true' : undefined}
							aria-describedby={errors.phone_number ? `${id}-phone-number-error` : undefined}
							onblur={() => validateField('phone_number')}
						/>
						{#if errors.phone_number}
							<p
								id={`${id}-phone-number-error`}
								class="text-xs font-semibold text-red-500"
								role="alert"
							>
								{errors.phone_number}
							</p>
						{/if}
					</div>

					<div class="space-y-2">
						<Label for={`${id}-role`}>{m.users_add_role_label()}</Label>
						<Select.Root
							type="single"
							name="role_code"
							items={roleOptions}
							bind:value={form.role_code}
						>
							<Select.Trigger
								id={`${id}-role`}
								aria-invalid={errors.role_code ? 'true' : undefined}
								aria-describedby={errors.role_code ? `${id}-role-error` : undefined}
							>
								<span>{selectedRoleLabel}</span>
								<ChevronDown size={17} strokeWidth={2.5} class="text-content-soft" />
							</Select.Trigger>
							<Select.Content>
								{#each roleOptions as option (option.value)}
									<Select.Item value={option.value} label={option.label}>{option.label}</Select.Item
									>
								{/each}
							</Select.Content>
						</Select.Root>
						{#if errors.role_code}
							<p id={`${id}-role-error`} class="text-xs font-semibold text-red-500" role="alert">
								{errors.role_code}
							</p>
						{/if}
					</div>
				</div>

				{#if hasValidated}
					<div
						class="mt-5 rounded-[1.5rem] border border-emerald-500/15 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
						role="status"
					>
						{m.users_add_validated_notice()}
					</div>
				{/if}
			</div>

			<div
				class="flex flex-col-reverse gap-3 border-t border-black/5 px-6 py-5 sm:flex-row sm:justify-end dark:border-white/10"
			>
				<Button type="button" variant="secondary" onclick={closeDialog}
					>{m.users_add_cancel()}</Button
				>
				<Button type="submit">
					<UserPlus size={18} strokeWidth={2.5} />
					{m.users_add_validate_action()}
				</Button>
			</div>
		</form>
	</Dialog.Content>
</Dialog.Root>
