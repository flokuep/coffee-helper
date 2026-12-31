<script lang="ts">
	import { t } from '#lib/utils/i18n';
	import type { Extraction } from '../../../generated/fetch-client';

	interface Props {
		extraction: Extraction;
	}

	let { extraction }: Props = $props();

	function formatEnumLabel(prefix: string, value: string | undefined): string {
		if (!value) return '–';
		return t(`${prefix}.${value.replaceAll(' ', '_')}`);
	}
</script>

<tr class="border-b border-[#e7e2da] last:border-b-0 dark:border-[#292420]">
	<td class="px-0.5 py-2.5 sm:px-1">{extraction.grind ?? '–'}</td>
	<td class="px-0.5 py-2.5 sm:px-1">{extraction.in != null ? `${extraction.in}g` : '–'}</td>
	<td class="px-0.5 py-2.5 sm:px-1">{extraction.time != null ? `${extraction.time}s` : '–'}</td>
	<td class="px-0.5 py-2.5 sm:px-1">{extraction.out != null ? `${extraction.out}g` : '–'}</td>
	<td class="px-0.5 py-2.5 leading-tight break-words sm:px-1">
		{formatEnumLabel('extractions.flowValues', extraction.flow)}
	</td>
	<td class="px-0.5 py-2.5 leading-tight break-words sm:px-1">
		{formatEnumLabel('extractions.profileValues', extraction.profile)}
	</td>
</tr>
