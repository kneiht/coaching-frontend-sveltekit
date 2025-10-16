<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time';
		value?: string;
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
		prefix?: Snippet;
		suffix?: Snippet;
		oninput?: (e: Event) => void;
		onchange?: (e: Event) => void;
	}

	let {
		type = 'text',
		value = $bindable(''),
		placeholder = '',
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
		prefix,
		suffix,
		oninput,
		onchange
	}: Props = $props();

	const inputClasses = $derived(() => {
		let base = 'input';
		if (bordered) base += ' input-bordered';
		if (ghost) base += ' input-ghost';
		if (size) base += ` input-${size}`;
		if (variant) base += ` input-${variant}`;
		if (error) base += ' input-error';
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
	<div class="relative">
		{#if prefix}
			<div class="absolute top-1/2 left-3 -translate-y-1/2">
				{@render prefix()}
			</div>
		{/if}
		<input
			id={label}
			{type}
			bind:value
			{placeholder}
			{disabled}
			{required}
			class={inputClasses()}
			class:pl-10={prefix}
			class:pr-10={suffix}
			{oninput}
			{onchange}
		/>
		{#if suffix}
			<div class="absolute top-1/2 right-3 -translate-y-1/2">
				{@render suffix()}
			</div>
		{/if}
	</div>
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
