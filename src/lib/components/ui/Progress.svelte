<script lang="ts">
	interface Props {
		value?: number;
		max?: number;
		variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		class?: string;
	}

	let {
		value = 0,
		max = 100,
		variant = 'primary',
		size = 'md',
		class: className = ''
	}: Props = $props();

	const progressClasses = $derived(() => {
		let base = 'progress';
		if (variant) base += ` progress-${variant}`;
		if (size) base += ` progress-${size}`;
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<progress class={progressClasses()} {value} {max}></progress>
