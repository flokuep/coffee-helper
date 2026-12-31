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
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a
		{href}
		aria-label={description}
		class="shrink-0 rounded-full bg-amber-700/10 px-3.5 py-1.5 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-700/15 dark:bg-amber-600/15 dark:text-amber-400 dark:hover:bg-amber-600/25"
	>
		{label}
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button
		class="my-1 w-full cursor-pointer rounded-xl bg-amber-700 px-3 py-3 text-sm font-semibold text-amber-50 shadow-[0_2px_10px_rgba(180,83,9,0.25)] transition hover:bg-amber-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-600 dark:shadow-[0_2px_10px_rgba(0,0,0,0.35)] dark:hover:bg-amber-500"
		{onclick}
		{type}
		{disabled}
		aria-label={description}
	>
		{label}
	</button>
{/if}
