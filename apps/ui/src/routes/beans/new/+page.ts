import type { PageLoad } from './$types';

export const load = (() => {
	return {
		meta: {
			title: 'Neue Bohne anlegen'
		}
	};
}) satisfies PageLoad;
