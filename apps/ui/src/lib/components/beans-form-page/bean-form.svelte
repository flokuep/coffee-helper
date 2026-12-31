<script lang="ts">
	import {
		beanControllerCreate,
		beanControllerUpdate,
		type Bean
	} from '../../../generated/fetch-client';
	import Button from '../generic/button.svelte';
	import InputTextual from '../generic/input-textual.svelte';
	import { t } from '#lib/utils/i18n';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import InputRadio from '../generic/input-radio.svelte';

	interface Props {
		bean?: Bean;
	}

	let { bean }: Props = $props();

	let name = $derived(bean ? bean.name : '');
	let manufacturer = $derived(bean ? bean.manufacturer : '');
	let profile = $derived(bean?.profile ?? '');
	let notes = $derived(bean?.notes ?? '');
	let decaf = $derived(bean?.decaf ? 'true' : 'false');
	let isSubmitting = $state(false);
	let errorMessage = $state<string | undefined>(undefined);

	async function onSave(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = undefined;
		isSubmitting = true;

		try {
			const payload = {
				name,
				manufacturer,
				profile,
				notes,
				decaf: decaf === 'true'
			};

			if (bean) {
				await beanControllerUpdate({
					id: bean.id,
					updateBeanDto: payload
				});
			} else {
				await beanControllerCreate({
					createBeanDto: payload
				});
			}
			await goto(resolve('/beans'), { invalidateAll: true });
		} catch (error) {
			console.error('Failed to save bean:', error);
			errorMessage = t('generic.saveError');
		} finally {
			isSubmitting = false;
		}
	}
</script>

<form onsubmit={onSave} class="space-y-1">
	{#if errorMessage}
		<div
			role="alert"
			class="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-800 shadow-[0_1px_2px_rgba(28,25,23,0.04)] dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-200"
		>
			{errorMessage}
		</div>
	{/if}
	<InputTextual label={t('beans.bean')} bind:value={name} required></InputTextual>
	<InputTextual label={t('beans.manufacturer')} bind:value={manufacturer} required></InputTextual>
	<InputTextual label={t('beans.profile')} bind:value={profile}></InputTextual>
	<InputRadio
		translationPrefix="generic.bool"
		options={['true', 'false']}
		label={t('beans.decaf')}
		bind:value={decaf}
	></InputRadio>
	<InputTextual label={t('beans.notes')} bind:value={notes}></InputTextual>
	<Button
		type="submit"
		disabled={isSubmitting}
		description={t('generic.saveForm')}
		label={t('generic.save')}
	></Button>
</form>
