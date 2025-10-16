<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
	import { fade } from 'svelte/transition';

	type Field = {
		id: string;
		name: string;
		label: string;
		type: string;
		required: boolean;
		placeholder?: string;
		autocomplete?: string;
	};

	interface Props {
		title: string;
		inputs: Field[];
		onSubmit?: (formData: Record<string, string>) => Promise<void>;
		isLoading?: boolean;
		errorMessage?: string;
		submitButtonLabels?: {
			neutral: string;
			loading: string;
		};

		children?: any;
	}

	let {
		title,
		inputs,
		onSubmit,
		isLoading = false,
		errorMessage = '',
		submitButtonLabels = { neutral: 'Gửi yêu cầu', loading: 'Đang xử lý ...' },
		children
	}: Props = $props();

	// Tạo state cho các giá trị form
	let formValues: Record<string, string> = {};

	// Khởi tạo giá trị mặc định cho các trường input
	$effect(() => {
		inputs.forEach((field) => {
			formValues[field.name] = '';
		});
	});

	function handleInput(e: Event, fieldName: string) {
		const target = e.target as HTMLInputElement;
		formValues[fieldName] = target.value;
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (onSubmit) {
			await onSubmit(formValues);
		}
	}
</script>

<div
	class="auth-card reveal active w-full max-w-md rounded-xl bg-white p-8 shadow-md"
	in:fade={{ duration: 300 }}
>
	<div class="mb-8 text-center">
		<img class="mx-auto h-12 w-auto" src={favicon} alt="EnglishCoaching Logo" />
		<h2 class="glass-title mt-4 font-display text-2xl font-semibold text-white">{title}</h2>
	</div>
	<div class="glass-content">
		<form class="space-y-6" onsubmit={handleSubmit}>
			<!-- Các trường input từ props -->
			{#snippet input(field: Field)}
				{#if field.id === 'remember-me'}
					<div class="flex items-center justify-between">
						<div class="flex items-center">
							<input
								class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
								id={field.id}
								name={field.name}
								type={field.type}
								required={field.required}
								value={formValues[field.name]}
								oninput={(e) => handleInput(e, field.name)}
							/>
							<div class="text-sm">
								<label for={field.id} class="ml-2 block text-sm text-gray-900">{field.label}</label>
							</div>
						</div>
						<div class="text-sm">
							<a href="/#" class="font-medium text-primary-600 hover:text-primary-500">
								Quên mật khẩu?
							</a>
						</div>
					</div>
				{:else}
					<div>
						<label for={field.id} class="mb-1 block text-sm font-medium text-gray-700"
							>{field.label}</label
						>
						<input
							class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
							id={field.id}
							name={field.name}
							type={field.type}
							required={field.required}
							placeholder={field.placeholder}
							value={formValues[field.name]}
							oninput={(e) => handleInput(e, field.name)}
						/>
					</div>
				{/if}
			{/snippet}

			{#each inputs as field (field.id)}
				{@render input(field)}
			{/each}

			<!-- Hiển thị lỗi nếu có -->
			{#if errorMessage}
				<div class="rounded border border-red-400 bg-red-100 p-2 text-sm font-medium text-red-600">
					{errorMessage}
				</div>
			{/if}

			<!-- Nút submit -->
			<div>
				<button
					type="submit"
					class="btn flex w-full items-center justify-center btn-primary"
					disabled={isLoading}
				>
					{#if isLoading}
						<svg
							class="mr-2 h-5 w-5 animate-spin text-white"
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
						>
							<circle
								class="opacity-25"
								cx="12"
								cy="12"
								r="10"
								stroke="currentColor"
								stroke-width="4"
							></circle>
							<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
						</svg>
						{submitButtonLabels.loading}
					{:else}
						{submitButtonLabels.neutral}
					{/if}
				</button>
			</div>
		</form>
		{@render children()}
	</div>
</div>

<style>
	.auth-card {
		position: relative;
		z-index: 1;
		/* Glassmorphism effect */
		background: rgba(34, 41, 73, 0.3); /* Darker glass background for better white text contrast */
		backdrop-filter: blur(2px) saturate(90%);
		-webkit-backdrop-filter: blur(2px) saturate(90%);
		border-radius: 1rem;
		border: 1px solid rgba(255, 255, 255, 0.3);
		box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
		color: #fff; /* Default white text */
	}

	.glass-title {
		text-shadow:
			0 2px 8px rgba(0, 0, 0, 0.55),
			0 1px 1px rgba(0, 0, 0, 0.25);
	}

	/* Ensure input fields remain readable */
	.auth-card :global(input) {
		background: rgba(229, 229, 229, 0.85);
		color: #222 !important;
		text-shadow: none;
	}

	.auth-card :global(input::placeholder) {
		color: #666 !important;
		opacity: 1;
	}
</style>
