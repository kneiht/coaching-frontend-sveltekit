<script lang="ts">
	interface Props {
		checked?: boolean;
		variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		disabled?: boolean;
		label?: string;
		class?: string;
		onchange?: (checked: boolean) => void;
	}

	let {
		checked = $bindable(false),
		variant = 'primary',
		size = 'md',
		disabled = false,
		label,
		class: className = '',
		onchange
	}: Props = $props();

	const toggleClasses = $derived(() => {
		let base = 'toggle';
		if (variant) base += ` toggle-${variant}`;
		if (size) base += ` toggle-${size}`;
		if (className) base += ` ${className}`;
		return base;
	});

	function handleChange() {
		onchange?.(checked);
	}
</script>

{#if label}
	<div class="form-control">
		<label class="label cursor-pointer justify-start gap-3">
			<input
				type="checkbox"
				bind:checked
				{disabled}
				class={toggleClasses()}
				onchange={handleChange}
			/>
			<span class="label-text">{label}</span>
		</label>
	</div>
{:else}
	<input type="checkbox" bind:checked {disabled} class={toggleClasses()} onchange={handleChange} />
{/if}
