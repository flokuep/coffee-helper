<script lang="ts">
	import { t } from '#lib/utils/i18n';

	interface Props {
		label: string;
		value: string | undefined;
		translationPrefix: string;
		options: string[];
	}

	let { label, options, translationPrefix, value = $bindable(undefined) }: Props = $props();
	const id = $props.id();

	function translationKey(option: string): string {
		return `${translationPrefix}.${option.replaceAll(' ', '_')}`;
	}
</script>

<fieldset class="mb-4 flex flex-col">
	<legend class="mb-1.5 text-sm font-medium text-[#675e56] dark:text-[#a69d95]">{label}</legend>
	<ul
		class="flex w-full items-center overflow-hidden rounded-xl border border-[#dfd9cf] bg-white shadow-[0_1px_2px_rgba(28,25,23,0.04)] dark:border-[#302a26] dark:bg-[#151210] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
	>
		{#each options as option (option)}
			<li class="w-full min-w-0 border-r border-[#e7e2da] last:border-r-0 dark:border-[#2b2623]">
				<div class="flex items-center">
					<input
						id={`${id}-${option.replaceAll(' ', '-')}`}
						bind:group={value}
						type="radio"
						value={option}
						name={id}
						class="peer sr-only"
					/>
					<label
						for={`${id}-${option.replaceAll(' ', '-')}`}
						class="w-full cursor-pointer px-1 py-2.5 text-center text-xs font-medium text-[#675e56] transition peer-checked:bg-amber-700 peer-checked:text-amber-50 peer-focus-visible:ring-2 peer-focus-visible:ring-amber-600 peer-focus-visible:ring-inset hover:bg-stone-50 dark:text-[#a69d95] dark:peer-checked:bg-amber-600 dark:peer-checked:text-amber-50 dark:hover:bg-white/5"
					>
						{t(translationKey(option))}
					</label>
				</div>
			</li>
		{/each}
	</ul>
</fieldset>
