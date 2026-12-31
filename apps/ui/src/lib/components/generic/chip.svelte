<script lang="ts">
	interface Props {
		label: string;
		active: boolean;
	}

	let { active = $bindable(false), label }: Props = $props();
</script>

<button
	type="button"
	aria-pressed={active}
	class="shrink-0 cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition {active
		? 'border-amber-700 bg-amber-700 text-amber-50 shadow-[0_2px_6px_rgba(180,83,9,0.28)] dark:border-amber-600 dark:bg-amber-600'
		: 'border-[#e7e2da] bg-white text-[#675e56] shadow-[0_1px_2px_rgba(28,25,23,0.04)] hover:border-amber-700/40 dark:border-[#2b2623] dark:bg-[#1a1715] dark:text-[#a69d95] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)] dark:hover:border-amber-600/45'}"
	onclick={() => (active = !active)}
>
	{label}
</button>
