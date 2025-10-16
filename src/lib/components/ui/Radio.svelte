<script lang="ts">
	interface Option {
		label: string;
		value: string | number;
		disabled?: boolean;
	}

	interface Props {
		options: Option[];
		value?: string | number;
		name: string;
		variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		class?: string;
		onchange?: (value: string | number) => void;
	}

	let {
		options,
		value = $bindable(''),
		name,
		variant = 'primary',
		size = 'md',
		class: className = '',
		onchange
	}: Props = $props();

	const radioClasses = $derived(() => {
		let base = 'radio';
		if (variant) base += ` radio-${variant}`;
		if (size) base += ` radio-${size}`;
		return base;
	});

	function handleChange(optionValue: string | number) {
		value = optionValue;
		onchange?.(optionValue);
	}
</script>

<div class="form-control {className}">
	{#each options as option (option.value)}
		<label class="label cursor-pointer justify-start gap-3">
			<input
				type="radio"
				{name}
				value={option.value}
				checked={value === option.value}
				disabled={option.disabled}
				class={radioClasses()}
				onchange={() => handleChange(option.value)}
			/>
			<span class="label-text">{option.label}</span>
		</label>
	{/each}
</div>
