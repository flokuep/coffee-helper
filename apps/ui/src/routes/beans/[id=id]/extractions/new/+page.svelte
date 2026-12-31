<script lang="ts">
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import { onDestroy } from 'svelte';
	import ExtractionForm from '#lib/components/extractions-form-page/extraction-form.svelte';
	import AppShellHeader from '#lib/components/generic/app-shell-header.svelte';
	import AppShell from '#lib/components/generic/app-shell.svelte';
	import { t } from '#lib/utils/i18n';
	import { releaseScreenLock, setScreenLock } from '#lib/utils/screen-lock';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
	let screenLock: WakeLockSentinel | null | undefined = undefined;

	// Set screen lock on entering the page
	afterNavigate(async ({ shallow, type }) => {
		if (shallow && type === 'goto') return;

		screenLock = await setScreenLock();
	});

	// Remove screen lock when leaving the page
	beforeNavigate(({ shallow, type }) => {
		if (shallow && type === 'goto') return;

		screenLock = releaseScreenLock(screenLock);
	});

	onDestroy(() => {
		screenLock = releaseScreenLock(screenLock);
	});
</script>

<AppShell pageTitle={t('extractions.add')}>
	{#snippet header()}
		<AppShellHeader title={t('extractions.add')} />
	{/snippet}

	<ExtractionForm beanId={data.beanId} lastExtraction={data.lastExtraction} />
</AppShell>
