import React from 'react';
import MovieList from '../MovieList/MovieList';
import MovieTicket from '../MovieTicket/MovieTicket';
import { Movie } from '../../types/Movie';

interface SavedMoviesProps {
	movies: Movie[] | null; // null until they load
	failed: boolean;
	onMarkAsWatched: (movie: Movie) => void;
	onDeleteMovie: (movieId: string) => void;
}

const SavedMovies: React.FC<SavedMoviesProps> = ({
	movies,
	failed,
	onMarkAsWatched,
	onDeleteMovie,
}) => (
	<MovieList
		title='Saved movies'
		count={movies?.length}
		failed={failed}
		emptyTitle='No saved movies yet'
		emptyText='When you find one you like, save it. Its ticket will wait for you here.'>
		{movies?.map((movie) => (
			<MovieTicket key={movie.movieId} movie={movie}>
				<button
					type='button'
					className='button'
					aria-label={`Watched it: ${movie.title}`}
					onClick={() => onMarkAsWatched(movie)}>
					Watched it
				</button>
				<button
					type='button'
					className='button button--outline'
					aria-label={`Remove ${movie.title}`}
					onClick={() => onDeleteMovie(movie.movieId)}>
					Remove
				</button>
			</MovieTicket>
		))}
	</MovieList>
);

export default SavedMovies;
