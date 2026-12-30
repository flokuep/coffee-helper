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

<tr>
	<td>{extraction.grind ?? '–'}</td>
	<td>{extraction.in != null ? `${extraction.in}g` : '–'}</td>
	<td>{extraction.time != null ? `${extraction.time}s` : '–'}</td>
	<td>{extraction.out != null ? `${extraction.out}g` : '–'}</td>
	<td>{formatEnumLabel('extractions.flowValues', extraction.flow)}</td>
	<td>{formatEnumLabel('extractions.profileValues', extraction.profile)}</td>
</tr>
