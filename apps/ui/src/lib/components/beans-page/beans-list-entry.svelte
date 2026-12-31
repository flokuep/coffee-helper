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
	class="rounded-2xl border border-[#e7e2da] bg-white shadow-[0_1px_2px_rgba(28,25,23,0.04),0_4px_12px_rgba(28,25,23,0.04)] transition duration-150 hover:-translate-y-px hover:border-amber-700/45 hover:shadow-[0_2px_6px_rgba(28,25,23,0.06),0_10px_22px_rgba(28,25,23,0.06)] dark:border-[#2b2623] dark:bg-[#1a1715] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_6px_18px_rgba(0,0,0,0.22)] dark:hover:border-amber-600/45 dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.45),0_12px_28px_rgba(0,0,0,0.32)]"
>
	<a class="block px-4 py-4" href={resolve('/beans/[id=id]', { id: String(bean.id) })}>
		<div class="flex flex-row items-center gap-1 text-[15px] tracking-tight">
			<span class="font-semibold">{bean.name},</span>
			<span class="font-normal text-[#675e56] dark:text-[#a69d95]">{bean.manufacturer}</span>
			{#if bean.decaf === true}
				<BeanOff size={15} strokeWidth={1.6} class="ms-1 text-[#675e56] dark:text-[#a69d95]" />
			{/if}
		</div>
		{#if extraction}
			<div
				class="mt-2.5 flex flex-row flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[13px] text-[#675e56] tabular-nums dark:text-[#a69d95]"
			>
				{#if extraction.flow !== 'perfect' || extraction.profile !== 'perfect'}
					<span
						class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/15 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400"
					>
						<ShieldAlert size={15} strokeWidth={1.9} aria-hidden="true" />
					</span>
				{/if}
				{#if extraction.in != null}
					<span class="inline-flex items-center gap-1">
						<Scale size={16} strokeWidth={1.5} aria-hidden="true" />
						<span class="text-[#1c1917] dark:text-[#f0ece7]">{extraction.in}g</span>
					</span>
				{/if}
				{#if extraction.grind != null}
					<span class="inline-flex items-center gap-1">
						<Settings size={16} strokeWidth={1.5} aria-hidden="true" />
						<span class="text-[#1c1917] dark:text-[#f0ece7]">{extraction.grind}</span>
					</span>
				{/if}
				{#if extraction.out != null}
					<span class="inline-flex items-center gap-1">
						<Coffee size={16} strokeWidth={1.5} aria-hidden="true" />
						<span class="text-[#1c1917] dark:text-[#f0ece7]">{extraction.out}g</span>
					</span>
				{/if}
				{#if extraction.time != null}
					<span class="inline-flex items-center gap-1">
						<Watch size={16} strokeWidth={1.5} aria-hidden="true" />
						<span class="text-[#1c1917] dark:text-[#f0ece7]">{extraction.time}s</span>
					</span>
				{/if}
			</div>
		{/if}
	</a>
</li>
