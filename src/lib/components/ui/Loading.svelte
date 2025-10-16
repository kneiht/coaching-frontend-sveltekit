<script lang="ts">
	interface Props {
		type?: 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		variant?:
			| 'primary'
			| 'secondary'
			| 'accent'
			| 'neutral'
			| 'info'
			| 'success'
			| 'warning'
			| 'error';
		class?: string;
	}

	let { type = 'spinner', size = 'md', variant, class: className = '' }: Props = $props();

	const loadingClasses = $derived(() => {
		let base = `loading loading-${type}`;
		if (size) base += ` loading-${size}`;
		if (variant) base += ` text-${variant}`;
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<span class={loadingClasses()}></span>
