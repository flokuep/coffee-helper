<script lang="ts">
	import { t } from '#lib/utils/i18n';
	import Time from 'svelte-time/Time.svelte';
	import type { Extraction } from '../../../generated/fetch-client';
	import { Settings, Scale, Coffee, Watch, Droplets, MessageCircleQuestion } from '@lucide/svelte';
	import Hint from '../generic/hint.svelte';

	interface Props {
		extraction: Extraction;
	}

	let { extraction }: Props = $props();

	function formatEnumLabel(prefix: string, value: string | undefined): string {
		if (!value) return '–';
		return t(`${prefix}.${value.replaceAll(' ', '_')}`);
	}
</script>

<div class="space-y-3">
	<h2
		class="border-b border-[#e7e2da] pb-1.5 text-sm font-medium text-[#675e56] dark:border-[#292420] dark:text-[#a69d95]"
	>
		{t('extractions.last')}
		<Time relative timestamp={extraction.createdAt}></Time>
	</h2>

	<div
		class="overflow-hidden rounded-2xl border border-[#e7e2da] bg-white shadow-[0_1px_2px_rgba(28,25,23,0.04),0_4px_12px_rgba(28,25,23,0.04)] dark:border-[#2b2623] dark:bg-[#1a1715] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_6px_18px_rgba(0,0,0,0.22)]"
	>
		<div class="grid grid-cols-2 tabular-nums">
			<div
				class="flex items-center justify-center gap-3 border-r border-b border-[#e7e2da] px-3 py-5 dark:border-[#292420]"
			>
				<Settings
					size={36}
					strokeWidth={1.5}
					class="shrink-0 text-[#675e56] dark:text-[#a69d95]"
					aria-hidden="true"
				/>
				<span class="text-2xl font-semibold">{extraction.grind ?? '–'}</span>
			</div>

			<div
				class="flex items-center justify-center gap-3 border-b border-[#e7e2da] px-3 py-5 dark:border-[#292420]"
			>
				<Scale
					size={36}
					strokeWidth={1.5}
					class="shrink-0 text-[#675e56] dark:text-[#a69d95]"
					aria-hidden="true"
				/>
				<span class="text-2xl font-semibold"
					>{extraction.in != null ? `${extraction.in}g` : '–'}</span
				>
			</div>

			<div
				class="flex items-center justify-center gap-3 border-r border-b border-[#e7e2da] px-3 py-5 dark:border-[#292420]"
			>
				<Watch
					size={36}
					strokeWidth={1.5}
					class="shrink-0 text-[#675e56] dark:text-[#a69d95]"
					aria-hidden="true"
				/>
				<span class="text-2xl font-semibold"
					>{extraction.time != null ? `${extraction.time}s` : '–'}</span
				>
			</div>

			<div
				class="flex items-center justify-center gap-3 border-b border-[#e7e2da] px-3 py-5 dark:border-[#292420]"
			>
				<Coffee
					size={36}
					strokeWidth={1.5}
					class="shrink-0 text-[#675e56] dark:text-[#a69d95]"
					aria-hidden="true"
				/>
				<span class="text-2xl font-semibold"
					>{extraction.out != null ? `${extraction.out}g` : '–'}</span
				>
			</div>

			<div
				class="flex items-center justify-center gap-2.5 border-r border-[#e7e2da] px-3 py-5 dark:border-[#292420]"
			>
				<Droplets
					size={34}
					strokeWidth={1.5}
					class="shrink-0 text-[#675e56] dark:text-[#a69d95]"
					aria-hidden="true"
				/>
				<span class="text-lg font-medium"
					>{formatEnumLabel('extractions.flowValues', extraction.flow)}</span
				>
			</div>

			<div class="flex items-center justify-center gap-2.5 px-3 py-5">
				<MessageCircleQuestion
					size={34}
					strokeWidth={1.5}
					class="shrink-0 text-[#675e56] dark:text-[#a69d95]"
					aria-hidden="true"
				/>
				<span class="text-lg font-medium"
					>{formatEnumLabel('extractions.profileValues', extraction.profile)}</span
				>
			</div>
		</div>
	</div>

	{#if extraction.nextExtractionHint}
		<Hint>
			{extraction.nextExtractionHint}
		</Hint>
	{/if}
</div>
