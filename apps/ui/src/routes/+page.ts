import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const ssr = false;
export const csr = true;

export const load = (() => {
	redirect(302, '/beans');
}) satisfies PageLoad;
