<script lang="ts">
	interface Option {
		label: string;
		value: string | number;
		disabled?: boolean;
	}

	interface Props {
		options: Option[];
		value?: string | number;
		placeholder?: string;
		size?: 'xs' | 'sm' | 'md' | 'lg';
		bordered?: boolean;
		ghost?: boolean;
		variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
		disabled?: boolean;
		required?: boolean;
		class?: string;
		label?: string;
		helperText?: string;
		error?: string;
		onchange?: (e: Event) => void;
	}

	let {
		options,
		value = $bindable(''),
		placeholder = 'Select an option',
		size = 'md',
		bordered = true,
		ghost = false,
		variant,
		disabled = false,
		required = false,
		class: className = '',
		label,
		helperText,
		error,
		onchange
	}: Props = $props();

	const selectClasses = $derived(() => {
		let base = 'select w-full';
		if (bordered) base += ' select-bordered';
		if (ghost) base += ' select-ghost';
		if (size) base += ` select-${size}`;
		if (variant) base += ` select-${variant}`;
		if (error) base += ' select-error';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class="form-control w-full">
	{#if label}
		<label class="label" for={label}>
			<span class="label-text">{label}{required ? ' *' : ''}</span>
		</label>
	{/if}
	<select id={label} bind:value {disabled} {required} class={selectClasses()} {onchange}>
		{#if placeholder}
			<option value="" disabled selected>{placeholder}</option>
		{/if}
		{#each options as option (option.value)}
			<option value={option.value} disabled={option.disabled}>
				{option.label}
			</option>
		{/each}
	</select>
	{#if error}
		<label class="label">
			<span class="label-text-alt text-error">{error}</span>
		</label>
	{:else if helperText}
		<label class="label">
			<span class="label-text-alt">{helperText}</span>
		</label>
	{/if}
</div>
