<script lang="ts">
	interface Props {
		value?: string;
		placeholder?: string;
		rows?: number;
		bordered?: boolean;
		ghost?: boolean;
		variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
		disabled?: boolean;
		required?: boolean;
		class?: string;
		label?: string;
		helperText?: string;
		error?: string;
		oninput?: (e: Event) => void;
		onchange?: (e: Event) => void;
	}

	let {
		value = $bindable(''),
		placeholder = '',
		rows = 3,
		bordered = true,
		ghost = false,
		variant,
		disabled = false,
		required = false,
		class: className = '',
		label,
		helperText,
		error,
		oninput,
		onchange
	}: Props = $props();

	const textareaClasses = $derived(() => {
		let base = 'textarea';
		if (bordered) base += ' textarea-bordered';
		if (ghost) base += ' textarea-ghost';
		if (variant) base += ` textarea-${variant}`;
		if (error) base += ' textarea-error';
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
	<textarea
		id={label}
		bind:value
		{placeholder}
		{rows}
		{disabled}
		{required}
		class={textareaClasses()}
		{oninput}
		{onchange}
	></textarea>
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
