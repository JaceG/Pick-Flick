import React from 'react';
import MovieList from '../MovieList/MovieList';
import MovieTicket from '../MovieTicket/MovieTicket';
import { Movie } from '../../types/Movie';

interface WatchedMoviesProps {
	watchedMovies: Movie[] | null; // null until they load
	failed: boolean;
	removeWatchedMovie: (id: string) => void;
}

const WatchedMovies: React.FC<WatchedMoviesProps> = ({
	watchedMovies,
	failed,
	removeWatchedMovie,
}) => (
	<MovieList
		title='Watched movies'
		count={watchedMovies?.length}
		failed={failed}
		compact
		emptyTitle='No watched movies yet'
		emptyText='Mark a saved movie as watched and its ticket stub goes here.'>
		{watchedMovies?.map((movie) => (
			<MovieTicket key={movie.movieId} movie={movie} torn>
				<button
					type='button'
					className='link-button'
					aria-label={`Remove ${movie.title}`}
					onClick={() => removeWatchedMovie(movie.movieId)}>
					Remove
				</button>
			</MovieTicket>
		))}
	</MovieList>
);

export default WatchedMovies;
