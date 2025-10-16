<script lang="ts">
	interface Props {
		src?: string;
		alt?: string;
		placeholder?: string;
		size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
		shape?: 'circle' | 'square';
		online?: boolean;
		offline?: boolean;
		class?: string;
	}

	let {
		src,
		alt = '',
		placeholder = '',
		size = 'md',
		shape = 'circle',
		online = false,
		offline = false,
		class: className = ''
	}: Props = $props();

	const sizeMap = {
		xs: 'w-8',
		sm: 'w-12',
		md: 'w-16',
		lg: 'w-24',
		xl: 'w-32'
	};

	const avatarClasses = $derived(() => {
		let base = 'avatar';
		if (online) base += ' online';
		if (offline) base += ' offline';
		if (placeholder) base += ' placeholder';
		if (className) base += ` ${className}`;
		return base;
	});
</script>

<div class={avatarClasses()}>
	<div class="{sizeMap[size]} {shape === 'circle' ? 'rounded-full' : 'rounded'}">
		{#if src}
			<img {src} {alt} />
		{:else if placeholder}
			<div class="flex h-full w-full items-center justify-center bg-neutral text-neutral-content">
				<span class="text-xl">{placeholder}</span>
			</div>
		{/if}
	</div>
</div>
