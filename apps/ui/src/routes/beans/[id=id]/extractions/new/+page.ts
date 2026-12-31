import { extractionControllerFindAllForBean } from '../../../../../generated/fetch-client';
import type { PageLoad } from './$types';

export const load = (async ({ params }) => {
	const beanId = Number.parseInt(params.id, 10);
	const extractions = await extractionControllerFindAllForBean({ beanId });

	const lastExtraction =
		extractions.length === 0
			? undefined
			: extractions.reduce((prev, cur) =>
					Date.parse(prev.createdAt) >= Date.parse(cur.createdAt) ? prev : cur
				);
	return {
		beanId,
		lastExtraction,
		meta: {
			title: 'Kaffeebohnen'
		}
	};
}) satisfies PageLoad;
