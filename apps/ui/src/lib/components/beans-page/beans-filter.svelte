<script lang="ts">
	import { t } from '#lib/utils/i18n';
	import Chip from '../generic/chip.svelte';

	interface Props {
		value: string;
		decaf: boolean;
	}

	let { value = $bindable(''), decaf = $bindable(false) }: Props = $props();
</script>

<div class="my-1 flex items-center gap-2.5">
	<input
		class="grow rounded-xl border border-[#dfd9cf] bg-white px-3.5 py-2.5 text-sm text-[#1c1917] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition placeholder:text-[#9c9288] focus:border-amber-700 focus:ring-3 focus:ring-amber-700/15 focus:outline-none dark:border-[#302a26] dark:bg-[#151210] dark:text-[#f0ece7] dark:placeholder:text-[#78716c] dark:focus:border-amber-600 dark:focus:ring-amber-600/20"
		id="filter"
		type="text"
		bind:value
		placeholder={t('generic.filter')}
	/>
	<Chip bind:active={decaf} label={t('beans.decaf')}></Chip>
</div>
