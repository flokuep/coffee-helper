import { beanControllerFindAll, type Bean } from '../../generated/fetch-client.js';
import type { PageLoad } from './$types';

function latestExtractionTimestamp(bean: Bean): number {
	if (bean.extractions.length === 0) {
		return 0;
	}
	return Math.max(...bean.extractions.map((e) => Date.parse(e.createdAt)));
}

export const load = (async () => {
	const beans = (await beanControllerFindAll()).toSorted(
		(a, b) => latestExtractionTimestamp(b) - latestExtractionTimestamp(a)
	);
	return {
		beans,
		meta: {
			title: 'Kaffeebohnen'
		}
	};
}) satisfies PageLoad;
