<script lang="ts">
	import { resolve } from '$app/paths';
	import { BeanOff, Coffee, Scale, Settings, ShieldAlert, Watch } from '@lucide/svelte';
	import type { Bean } from '../../../generated/fetch-client';

	interface Props {
		bean: Bean;
	}

	let { bean }: Props = $props();

	let extraction = $derived(
		bean.extractions.toSorted((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).at(0)
	);
</script>

<li
	class="my-2 rounded-xl border-1 border-stone-300 bg-stone-50 p-5 dark:border-stone-700 dark:bg-stone-900"
>
	<a href={resolve('/beans/[id=id]', { id: String(bean.id) })}>
		<div class="flex flex-row items-center">
			{bean.name}, {bean.manufacturer}
			{#if bean.decaf === true}
				<BeanOff size={15} strokeWidth={1} class="ms-2" />
			{/if}
		</div>
		{#if extraction}
			<div class="flex flex-row items-center">
				{#if extraction.flow !== 'perfect' || extraction.profile !== 'perfect'}
					<ShieldAlert
						size={20}
						strokeWidth={2}
						fill="oklch(80.8% 0.114 19.571)"
						class="me-4"
						aria-hidden="true"
					/>
				{/if}
				{#if extraction.in != null}
					<Scale size={20} strokeWidth={1} class="me-1" aria-hidden="true" />{extraction.in}g
				{/if}
				{#if extraction.grind != null}
					<Settings
						size={20}
						strokeWidth={1}
						class="ms-4 me-1"
						aria-hidden="true"
					/>{extraction.grind}
				{/if}
				{#if extraction.out != null}
					<Coffee size={20} strokeWidth={1} class="ms-4 me-1" aria-hidden="true" />{extraction.out}g
				{/if}
				{#if extraction.time != null}
					<Watch
						size={20}
						strokeWidth={1}
						class="ms-3 me-0.5"
						aria-hidden="true"
					/>{extraction.time}s
				{/if}
			</div>
		{/if}
	</a>
</li>
