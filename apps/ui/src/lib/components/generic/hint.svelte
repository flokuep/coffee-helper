<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div
	class="flex items-center justify-center rounded-2xl border border-[#f0d79c] bg-[#fff9eb] px-4 py-3.5 text-center text-sm font-medium text-[#7c4a0c] shadow-[0_1px_2px_rgba(28,25,23,0.04),0_4px_12px_rgba(28,25,23,0.04)] dark:border-amber-600/30 dark:bg-amber-600/10 dark:text-amber-300 dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
>
	{@render children?.()}
</div>
