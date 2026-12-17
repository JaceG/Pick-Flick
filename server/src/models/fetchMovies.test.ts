import assert from 'node:assert/strict';
import { test } from 'node:test';
import axios from 'axios';
import { fetchMovies } from './fetchMovies.js';

const stubTmdb = (movies: object[], totalPages: number) => {
	const pages: number[] = [];
	axios.get = (async (_url: string, { params }: any) => {
		pages.push(params.page);
		return {
			data: {
				results: params.page <= totalPages ? movies : [],
				total_pages: totalPages,
				total_results: movies.length * totalPages,
			},
		};
	}) as typeof axios.get;
	return pages;
};

test('goes back to page 1 when the filters only have one page', async () => {
	const pages = stubTmdb([{ id: 1 }], 1);
	assert.deepEqual(await fetchMovies({ page: 300 }), [{ id: 1 }]);
	assert.deepEqual(pages, [300, 1]);
});

test('returns nothing after one request when no movie matches', async () => {
	const pages = stubTmdb([], 1); // An empty search can still report a page
	assert.deepEqual(await fetchMovies({ page: 300 }), []);
	assert.equal(pages.length, 1);
});
