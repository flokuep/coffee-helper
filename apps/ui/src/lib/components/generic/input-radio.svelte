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

<fieldset class="mb-5 flex flex-col">
	<legend class="mb-1 text-sm">{label}</legend>
	<ul
		class="w-full items-center overflow-hidden rounded-md border-1 border-gray-300 bg-white text-base sm:flex dark:border-stone-800 dark:bg-stone-900"
	>
		{#each options as option (option)}
			<li class="w-full">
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
						class="w-full cursor-pointer border-r border-gray-200 py-2 text-center text-sm font-medium text-gray-900 peer-checked:bg-yellow-600 peer-checked:text-yellow-50 peer-focus-visible:ring-2 peer-focus-visible:ring-yellow-600 peer-focus-visible:ring-inset last:border-r-0 dark:border-stone-700 dark:text-stone-300 dark:peer-checked:bg-amber-600 dark:peer-checked:text-stone-50"
						>{t(translationKey(option))}
					</label>
				</div>
			</li>
		{/each}
	</ul>
</fieldset>
