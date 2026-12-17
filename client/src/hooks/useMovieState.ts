import { useState } from 'react';
import { getBaseUrl } from '../utils/getBaseUrl';
import axios from 'axios';
import { PickedMovie } from '../types/Movie';

const CURRENT_YEAR = new Date().getFullYear();

export const useMovieState = () => {
	const [movie, setMovie] = useState<PickedMovie | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<'no-match' | 'failed' | null>(null);
	const [loggedIn, setLoggedIn] = useState(
		() => !!localStorage.getItem('token')
	);

	const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
	const [yearRange, setYearRange] = useState<[number, number]>([
		1988,
		CURRENT_YEAR,
	]);
	const [runtimeRange, setRuntimeRange] = useState<[number, number]>([
		0, 360,
	]);
	const [selectedLanguage, setSelectedLanguage] = useState<string>('any');

	const handleFetchMovie = async () => {
		setLoading(true);
		setError(null);
		setMovie(null);
		let failure: 'no-match' | 'failed' | null = 'failed';
		for (let i = 0; i < 10; i++) {
			try {
				const baseUrl = await getBaseUrl();
				const response = await axios.get(
					`${baseUrl}/api/movies/random`,
					{
						params: {
							genre: selectedGenres.join(','),
							startYear: yearRange[0],
							endYear: yearRange[1],
							minRuntime: runtimeRange[0],
							maxRuntime: runtimeRange[1],
							language:
								selectedLanguage === 'any'
									? undefined
									: selectedLanguage,
						},
					}
				);
				const fetchedMovie = response.data;
				setMovie({
					...fetchedMovie,
					imdbId: fetchedMovie.imdbId || 'N/A',
					streaming: fetchedMovie.streaming || [],
				});
				failure = null;
				break;
			} catch (err) {
				console.error('Error fetching movie:', err);
				if (axios.isAxiosError(err) && err.response?.status === 404) {
					failure = 'no-match'; // Asking again can't help
					break;
				}
			}
		}
		setError(failure);
		setLoading(false);
	};

	const clearMovie = () => {
		setMovie(null);
		setError(null);
	};

	return {
		movie,
		loading,
		error,
		loggedIn,
		selectedGenres,
		yearRange,
		runtimeRange,
		selectedLanguage,
		setLoggedIn,
		setSelectedGenres,
		setYearRange,
		setRuntimeRange,
		setSelectedLanguage,
		handleFetchMovie,
		clearMovie,
	};
};
