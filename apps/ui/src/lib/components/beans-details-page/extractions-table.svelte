<script lang="ts">
	import { t } from '#lib/utils/i18n';
	import { Coffee, Droplets, MessageCircleQuestion, Scale, Settings, Watch } from '@lucide/svelte';
	import type { Extraction } from '../../../generated/fetch-client';
	import ExtractionsListEntry from './extractions-table-entry.svelte';

	interface Props {
		extractions: Extraction[];
	}

	let { extractions }: Props = $props();
</script>

{#if extractions.length > 0}
	<h2 class="mt-5 mb-2 border-b-1 border-yellow-600">{t('extractions.previous')}</h2>
	<table class="mx-2 w-full table-fixed border-separate border-spacing-y-2 text-sm">
		<thead>
			<tr>
				<th>
					<Settings strokeWidth={1} aria-hidden="true" />
					<span class="sr-only">{t('extractions.grind')}</span>
				</th>
				<th>
					<Scale strokeWidth={1} aria-hidden="true" />
					<span class="sr-only">{t('extractions.in')}</span>
				</th>
				<th>
					<Watch strokeWidth={1} aria-hidden="true" />
					<span class="sr-only">{t('extractions.time')}</span>
				</th>
				<th>
					<Coffee strokeWidth={1} aria-hidden="true" />
					<span class="sr-only">{t('extractions.out')}</span>
				</th>
				<th>
					<Droplets strokeWidth={1} aria-hidden="true" />
					<span class="sr-only">{t('extractions.flow')}</span>
				</th>
				<th>
					<MessageCircleQuestion strokeWidth={1} aria-hidden="true" />
					<span class="sr-only">{t('extractions.profile')}</span>
				</th>
			</tr>
		</thead>
		<tbody>
			{#each extractions as extraction (extraction.id)}
				<ExtractionsListEntry {extraction} />
			{/each}
		</tbody>
	</table>
{/if}
