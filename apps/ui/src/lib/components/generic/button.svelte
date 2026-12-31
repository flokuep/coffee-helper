<script lang="ts">
	interface Props {
		description: string;
		label: string;
		type?: 'button' | 'link' | 'submit';
		disabled?: boolean;
		onclick?: () => void;
		href?: string;
	}

	let {
		description,
		label,
		type = 'button',
		disabled = false,
		onclick = undefined,
		href = undefined
	}: Props = $props();
</script>

{#if type && type === 'link'}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a {href} aria-label={description}>{label}</a>
{:else}
	<button
		class="my-1 w-full cursor-pointer rounded-md bg-yellow-600 px-2 py-2 text-sm text-yellow-50 hover:bg-yellow-900 hover:text-stone-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-600"
		{onclick}
		{type}
		{disabled}
		aria-label={description}>{label}</button
	>
{/if}
