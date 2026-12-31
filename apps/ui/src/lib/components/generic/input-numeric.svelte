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

<div class="mb-5 flex flex-col">
	<label class="mb-1 text-sm" for={id}>{label}</label>
	<input
		class="rounded-md border-1 border-gray-300 px-3 py-1.5 text-base focus:outline-1 focus:outline-yellow-600 dark:border-stone-800"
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
