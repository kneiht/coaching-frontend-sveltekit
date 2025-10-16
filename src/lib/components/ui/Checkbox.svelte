<script lang="ts">
	interface Props {
		checked?: boolean;
		variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		disabled?: boolean;
		indeterminate?: boolean;
		label?: string;
		class?: string;
		onchange?: (e: Event) => void;
	}

	let {
		checked = $bindable(false),
		variant = 'primary',
		size = 'md',
		disabled = false,
		indeterminate = false,
		label,
		class: className = '',
		onchange
	}: Props = $props();

	const checkboxClasses = $derived(() => {
		let base = 'checkbox';
		if (variant) base += ` checkbox-${variant}`;
		if (size) base += ` checkbox-${size}`;
		if (className) base += ` ${className}`;
		return base;
	});
</script>

{#if label}
	<div class="form-control">
		<label class="label cursor-pointer justify-start gap-3">
			<input
				type="checkbox"
				bind:checked
				{disabled}
				{indeterminate}
				class={checkboxClasses()}
				{onchange}
			/>
			<span class="label-text">{label}</span>
		</label>
	</div>
{:else}
	<input
		type="checkbox"
		bind:checked
		{disabled}
		{indeterminate}
		class={checkboxClasses()}
		{onchange}
	/>
{/if}
