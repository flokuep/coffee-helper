<script lang="ts">
	import { resolve } from '$app/paths';
	import { Coffee } from '@lucide/svelte';
	import Button from './button.svelte';

	type Props = {
		title: string;
		action?: {
			label: string;
			href: string;
		};
	};

	const { title, action }: Props = $props();
</script>

<header
	class="flex flex-row items-center gap-2.5 border-b border-amber-700/45 px-0.5 pb-3 dark:border-amber-600/45"
>
	<a
		href={resolve('/beans')}
		aria-label="Start"
		class="shrink-0 text-amber-700 transition-opacity hover:opacity-80 dark:text-amber-500"
	>
		<Coffee size={22} strokeWidth={1.7} />
	</a>
	<h1 class="min-w-0 grow truncate text-xl font-semibold tracking-tight">{title}</h1>
	{#if action}
		<Button type="link" description={action.label} label={action.label} href={action.href}></Button>
	{/if}
</header>
