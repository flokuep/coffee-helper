<script lang="ts">
	import { resolve } from '$app/paths';
	import { t } from '#lib/utils/i18n';
	import type { Bean } from '../../../generated/fetch-client';
	import ExtractionDetails from './extraction-details.svelte';
	import ExtractionsTable from './extractions-table.svelte';

	interface Props {
		bean: Bean;
	}

	let { bean }: Props = $props();
</script>

<div class="space-y-5">
	{#if bean.profile || bean.notes}
		<div class="space-y-1 text-sm text-[#675e56] dark:text-[#a69d95]">
			{#if bean.profile}
				<p>
					<span class="font-medium text-[#1c1917] dark:text-[#f0ece7]">{t('beans.profile')}:</span>
					{bean.profile}
				</p>
			{/if}
			{#if bean.notes}
				<p>
					<span class="font-medium text-[#1c1917] dark:text-[#f0ece7]">{t('beans.notes')}:</span>
					{bean.notes}
				</p>
			{/if}
		</div>
	{/if}
	{#if bean.extractions.length == 0}
		<p class="text-sm text-[#675e56] dark:text-[#a69d95]">{t('extractions.none')}</p>
	{:else}
		<ExtractionDetails extraction={bean.extractions[0]} />
		<ExtractionsTable extractions={bean.extractions.slice(1)} />
	{/if}
	<p class="pt-1 text-center">
		<a
			class="inline-block rounded-full border border-[#e7e2da] bg-white px-4 py-1.5 text-sm font-medium text-[#675e56] shadow-[0_1px_2px_rgba(28,25,23,0.04)] transition hover:border-amber-700/45 hover:text-[#1c1917] dark:border-[#2b2623] dark:bg-[#1a1715] dark:text-[#a69d95] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)] dark:hover:border-amber-600/45 dark:hover:text-[#f0ece7]"
			href={resolve('/beans/[id=id]/edit', { id: String(bean.id) })}
		>
			{t('generic.edit')}
		</a>
	</p>
</div>
