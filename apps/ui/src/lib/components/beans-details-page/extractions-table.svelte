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
	<div class="space-y-2.5">
		<h2
			class="border-b border-[#e7e2da] pb-1.5 text-sm font-medium text-[#675e56] dark:border-[#292420] dark:text-[#a69d95]"
		>
			{t('extractions.previous')}
		</h2>
		<div
			class="overflow-hidden rounded-2xl border border-[#e7e2da] bg-white shadow-[0_1px_2px_rgba(28,25,23,0.04),0_4px_12px_rgba(28,25,23,0.04)] dark:border-[#2b2623] dark:bg-[#1a1715] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_6px_18px_rgba(0,0,0,0.22)]"
		>
			<table class="w-full table-fixed text-center text-xs tabular-nums sm:text-[13px]">
				<colgroup>
					<col class="w-[12%]" />
					<col class="w-[12%]" />
					<col class="w-[12%]" />
					<col class="w-[12%]" />
					<col class="w-[26%]" />
					<col class="w-[26%]" />
				</colgroup>
				<thead>
					<tr
						class="border-b border-[#e7e2da] text-[#675e56] dark:border-[#292420] dark:text-[#a69d95]"
					>
						<th class="py-2.5">
							<div class="flex justify-center">
								<Settings size={16} strokeWidth={1.5} aria-hidden="true" />
							</div>
							<span class="sr-only">{t('extractions.grind')}</span>
						</th>
						<th class="py-2.5">
							<div class="flex justify-center">
								<Scale size={16} strokeWidth={1.5} aria-hidden="true" />
							</div>
							<span class="sr-only">{t('extractions.in')}</span>
						</th>
						<th class="py-2.5">
							<div class="flex justify-center">
								<Watch size={16} strokeWidth={1.5} aria-hidden="true" />
							</div>
							<span class="sr-only">{t('extractions.time')}</span>
						</th>
						<th class="py-2.5">
							<div class="flex justify-center">
								<Coffee size={16} strokeWidth={1.5} aria-hidden="true" />
							</div>
							<span class="sr-only">{t('extractions.out')}</span>
						</th>
						<th class="py-2.5">
							<div class="flex justify-center">
								<Droplets size={16} strokeWidth={1.5} aria-hidden="true" />
							</div>
							<span class="sr-only">{t('extractions.flow')}</span>
						</th>
						<th class="py-2.5">
							<div class="flex justify-center">
								<MessageCircleQuestion size={16} strokeWidth={1.5} aria-hidden="true" />
							</div>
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
		</div>
	</div>
{/if}
