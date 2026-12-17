import axios from 'axios';

export const fetchMovies = async (
	params: any,
	maxRetries = 10
): Promise<any[]> => {
	for (let attempt = 0; attempt < maxRetries; attempt++) {
		try {
			// Make the API request
			const response = await axios.get(
				'https://api.themoviedb.org/3/discover/movie',
				{ params }
			);

			const {
				results,
				total_pages: totalPages,
				total_results: totalResults,
			} = response.data;
			if (results?.length > 0) {
				return results;
			}
			if (!totalResults) {
				return []; // Nothing matches, even if total_pages isn't 0
			}

			// The page was past the end: pick one that exists (TMDB serves at most 500)
			params.page =
				Math.floor(Math.random() * Math.min(totalPages, 500)) + 1;
		} catch (error) {
			// Handle Axios-specific errors
			if (axios.isAxiosError(error)) {
				console.error(
					'Axios error during TMDB fetch:',
					error.response?.data || error.message
				);

				// Handle rate-limiting errors
				if (error.response?.status === 429) {
					console.error(
						'Rate limit exceeded. Waiting before retrying...'
					);
					await new Promise(
						(resolve) => setTimeout(resolve, 1000) // Wait 1 second before retrying
					);
				}
			} else {
				// Log unexpected errors
				console.error('Unexpected error during movie fetch:', error);
			}
		}
	}

	throw new Error('TMDB did not return any movies after maximum retries.');
};
