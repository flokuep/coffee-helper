<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		header?: Snippet;
		children: Snippet;
		pageTitle?: string;
	};

	const { header, children, pageTitle }: Props = $props();
</script>

<svelte:head>
	{#if pageTitle}
		<title>{pageTitle} | CoffeeHelper</title>
	{:else}
		<title>CoffeeHelper</title>
	{/if}
</svelte:head>
<div class="flex min-w-0 flex-col overflow-x-clip px-4 pt-3 pb-6 sm:px-5">
	{#if header}
		{@render header()}
	{/if}
	<div class="min-w-0 pt-4">
		{@render children()}
	</div>
</div>
