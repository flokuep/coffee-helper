import { extractionControllerFindOne } from '../../../../../../generated/fetch-client';
import type { PageLoad } from './$types';

export const load = (async ({ params }) => {
	const beanId = Number.parseInt(params.id, 10);
	const extractionId = Number.parseInt(params.extractionId, 10);
	const extraction = await extractionControllerFindOne({ id: extractionId });
	return {
		beanId,
		extraction,
		meta: {
			title: 'Kaffeebohnen'
		}
	};
}) satisfies PageLoad;
