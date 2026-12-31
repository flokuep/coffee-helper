<script lang="ts">
	import BeansFilter from '#lib/components/beans-page/beans-filter.svelte';
	import BeansList from '#lib/components/beans-page/beans-list.svelte';
	import AppShellHeader from '#lib/components/generic/app-shell-header.svelte';
	import AppShell from '#lib/components/generic/app-shell.svelte';
	import { t } from '#lib/utils/i18n';
	import type { Bean } from '../../generated/fetch-client';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
	let filterValue = $state('');
	let filterDecaf = $state(false);

	function filter(bean: Bean) {
		const query = filterValue.trim().toLowerCase();
		const textMatch =
			!query ||
			bean.name?.toLowerCase().includes(query) ||
			bean.manufacturer?.toLowerCase().includes(query) ||
			bean.profile?.toLowerCase().includes(query);

		const decafMatch = !filterDecaf || bean.decaf;

		return Boolean(textMatch) && decafMatch;
	}

	const currentBeans = $derived(data.beans.slice(0, 4).filter(filter));
	const otherBeans = $derived(data.beans.slice(4).filter(filter));
</script>

<AppShell pageTitle={t('beans.beans')}>
	{#snippet header()}
		<AppShellHeader
			title={t('beans.beans')}
			action={{ label: t('generic.new'), href: '/beans/new' }}
		></AppShellHeader>
	{/snippet}
	<BeansFilter bind:value={filterValue} bind:decaf={filterDecaf} />
	{#if currentBeans.length > 0 || otherBeans.length === 0}
		<h2
			class="mt-6 border-b border-[#e7e2da] pb-1.5 text-sm font-medium text-[#675e56] dark:border-[#292420] dark:text-[#a69d95]"
		>
			{t('beans.currentBeans')}
		</h2>
		<BeansList beans={currentBeans} />
	{/if}
	{#if otherBeans.length > 0}
		<h2
			class="mt-8 border-b border-[#e7e2da] pb-1.5 text-sm font-medium text-[#675e56] dark:border-[#292420] dark:text-[#a69d95]"
		>
			{t('beans.moreBeans')}
		</h2>
		<BeansList beans={otherBeans} />
	{/if}
</AppShell>
