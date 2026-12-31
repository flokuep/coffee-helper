<script lang="ts">
	import Button from '../generic/button.svelte';
	import InputTextual from '../generic/input-textual.svelte';
	import { t } from '#lib/utils/i18n';
	import {
		extractionControllerCreate,
		extractionControllerUpdate,
		type Extraction
	} from '../../../generated/fetch-client';
	import InputNumeric from '../generic/input-numeric.svelte';
	import InputRadio from '../generic/input-radio.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Hint from '../generic/hint.svelte';

	interface Props {
		beanId: number;
		extraction?: Extraction;
		lastExtraction?: Extraction;
	}

	let { extraction, beanId, lastExtraction }: Props = $props();

	let grind = $derived(extraction?.grind);
	let coffeeIn = $derived(extraction?.in);
	let coffeeOut = $derived(extraction?.out);
	let time = $derived(extraction?.time);
	let barista = $derived(extraction?.barista);
	let flow = $derived(extraction?.flow);
	let profile = $derived(extraction?.profile);
	let nextExtractionHint = $derived(extraction?.nextExtractionHint);
	let isSubmitting = $state(false);
	let errorMessage = $state<string | undefined>(undefined);

	async function onSave(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = undefined;
		isSubmitting = true;

		try {
			const payload = {
				grind,
				in: coffeeIn,
				out: coffeeOut,
				time,
				barista,
				flow,
				profile,
				nextExtractionHint
			};

			if (extraction) {
				await extractionControllerUpdate({
					id: extraction.id,
					updateExtractionDto: payload
				});
			} else {
				await extractionControllerCreate({
					createExtractionDto: payload,
					beanId
				});
			}
			await goto(resolve('/beans/[id=id]', { id: String(beanId) }), { invalidateAll: true });
		} catch (error) {
			console.error('Failed to save extraction:', error);
			errorMessage = t('generic.saveError');
		} finally {
			isSubmitting = false;
		}
	}

	function getPlaceholder(value: number | string | undefined): string | undefined {
		if (value === undefined || value === null || value === '') {
			return undefined;
		}

		return `${t('extractions.last')}: ${value}`;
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
	{#if lastExtraction?.nextExtractionHint}
		<div class="mb-5">
			<Hint>
				{lastExtraction.nextExtractionHint}
			</Hint>
		</div>
	{/if}
	<InputNumeric
		label={t('extractions.grind')}
		bind:value={grind}
		step={0.5}
		placeholder={getPlaceholder(lastExtraction?.grind)}
	></InputNumeric>
	<InputNumeric
		label={t('extractions.in')}
		bind:value={coffeeIn}
		step={0.1}
		min={0.1}
		placeholder={getPlaceholder(lastExtraction?.in)}
	></InputNumeric>
	<InputNumeric label={t('extractions.out')} bind:value={coffeeOut} step={0.1} min={0.1}
	></InputNumeric>
	<InputNumeric label={t('extractions.time')} bind:value={time} step={0.1} min={0.1}></InputNumeric>
	<InputTextual label={t('extractions.barista')} bind:value={barista}></InputTextual>
	<InputRadio
		label={t('extractions.profile')}
		bind:value={profile}
		translationPrefix="extractions.profileValues"
		options={['very sour', 'sour', 'perfect', 'bitter', 'very bitter']}
	></InputRadio>
	<InputRadio
		label={t('extractions.flow')}
		bind:value={flow}
		translationPrefix="extractions.flowValues"
		options={['very slow', 'slow', 'perfect', 'fast', 'very fast']}
	></InputRadio>
	<InputTextual label={t('extractions.nextExtractionHint')} bind:value={nextExtractionHint}
	></InputTextual>
	<Button
		type="submit"
		disabled={isSubmitting}
		description={t('generic.saveForm')}
		label={t('generic.save')}
	></Button>
</form>
