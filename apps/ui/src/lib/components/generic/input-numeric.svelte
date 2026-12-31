<script lang="ts">
	interface Props {
		label: string;
		value: number | undefined;
		step?: number | undefined;
		min?: number | undefined;
		max?: number | undefined;
		placeholder?: string | undefined;
		required?: boolean;
	}

	let {
		label,
		step,
		min,
		max,
		placeholder,
		required = false,
		value = $bindable(undefined)
	}: Props = $props();
	const id = $props.id();
</script>

<div class="mb-4 flex flex-col">
	<label class="mb-1.5 text-sm font-medium text-[#675e56] dark:text-[#a69d95]" for={id}
		>{label}</label
	>
	<input
		class="rounded-xl border border-[#dfd9cf] bg-white px-3.5 py-2.5 text-sm text-[#1c1917] tabular-nums shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition placeholder:text-[#9c9288] focus:border-amber-700 focus:ring-3 focus:ring-amber-700/15 focus:outline-none dark:border-[#302a26] dark:bg-[#151210] dark:text-[#f0ece7] dark:placeholder:text-[#78716c] dark:focus:border-amber-600 dark:focus:ring-amber-600/20"
		{id}
		type="number"
		{step}
		{min}
		{max}
		{placeholder}
		{required}
		bind:value
	/>
</div>
