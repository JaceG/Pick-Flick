import React, { useCallback, useEffect, useState } from 'react';
import {
	Link,
	Navigate,
	NavLink,
	Route,
	Routes,
	useLocation,
	useNavigate,
} from 'react-router-dom';
import axios from 'axios';
import hotjar from '@hotjar/browser';
import './App.css';
import Picker from './components/Picker/Picker';
import Countdown from './components/Countdown/Countdown';
import MovieDisplay from './components/MovieDisplay/MovieDisplay';
import AuthPage from './components/Auth/AuthPage/AuthPage';
import SavedMovies from './components/SavedMovies/SavedMovies';
import WatchedMovies from './components/WatchedMovies/WatchedMovies';
import AutoLogoutHandler from './utils/AutoLogoutHandler';
import { useMovieState } from './hooks/useMovieState';
import { Movie, PickedMovie } from './types/Movie';

const API_BASE_URL =
	import.meta.env.VITE_API_BASE_URL || window.location.origin;

const authHeaders = () => ({
	headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
});

const isExpiredSession = (err: unknown) =>
	axios.isAxiosError(err) && err.response?.status === 401;

const App: React.FC = () => {
	const movieState = useMovieState();
	const { movie, loading, loggedIn, setLoggedIn, handleFetchMovie, clearMovie } =
		movieState;

	const [savedMovies, setSavedMovies] = useState<Movie[] | null>(null);
	const [watchedMovies, setWatchedMovies] = useState<Movie[] | null>(null);
	const [listsFailed, setListsFailed] = useState(false);
	const [notice, setNotice] = useState<string | null>(null);
	const navigate = useNavigate();
	const { pathname } = useLocation();

	useEffect(() => {
		hotjar.init(5320787, 6);
	}, []);

	const endSession = useCallback(
		(reason: string | null) => {
			localStorage.removeItem('token');
			setLoggedIn(false);
			setSavedMovies(null);
			setWatchedMovies(null);
			setNotice(reason);
			navigate('/auth/login');
		},
		[navigate, setLoggedIn]
	);

	const handleTimeout = useCallback(
		() =>
			endSession('You were logged out after an hour away. Log in to carry on.'),
		[endSession]
	);

	const handleExpired = useCallback(
		() => endSession('Your session ended. Log in to carry on.'),
		[endSession]
	);

	// Load the saved and watched movies from the API
	useEffect(() => {
		if (!loggedIn) return;
		let stale = false;

		const loadLists = async () => {
			try {
				const [saved, watched] = await Promise.all(
					['saved', 'watched'].map((list) =>
						axios.get<Movie[]>(
							`${API_BASE_URL}/api/movies/${list}`,
							authHeaders()
						)
					)
				);
				if (stale) return;
				setSavedMovies(saved.data);
				setWatchedMovies(watched.data);
				setListsFailed(false);
			} catch (err) {
				if (stale) return;
				if (isExpiredSession(err)) {
					handleExpired();
				} else {
					setListsFailed(true);
				}
			}
		};

		loadLists();
		return () => {
			stale = true;
		};
	}, [loggedIn, pathname, handleExpired]);

	// Returns a message to show when the movie can't be saved
	const saveMovie = async (picked: PickedMovie): Promise<string | null> => {
		try {
			await axios.post(
				`${API_BASE_URL}/api/movies/save`,
				{
					movieId: picked.imdbId,
					title: picked.title,
					poster: picked.poster || '',
					genres: picked.genres,
					releaseYear: picked.releaseYear || null,
					synopsis: picked.synopsis || null,
					runtime: picked.runtime || null,
					cast: picked.cast || [],
					directors: picked.directors || [],
					producers: picked.producers || [],
					// Keep only what the tickets show
					streaming: (picked.streaming || []).map(
						({ link, service }) => ({
							link,
							service: {
								name: service?.name,
								imageSet: service?.imageSet,
							},
						})
					),
				},
				authHeaders()
			);
			navigate('/saved-movies');
			return null;
		} catch (err) {
			if (isExpiredSession(err)) {
				handleExpired();
				return null;
			}
			return (
				(axios.isAxiosError(err) && err.response?.data?.message) ||
				'We couldn’t save this movie. Try again in a moment.'
			);
		}
	};

	// Move a movie from the saved list to the watched list
	const markAsWatched = async (watched: Movie) => {
		try {
			await axios.put(
				`${API_BASE_URL}/api/movies/watched`,
				{ movieId: watched.movieId, status: 1 },
				authHeaders()
			);
			setSavedMovies(
				(prev) =>
					prev?.filter((m) => m.movieId !== watched.movieId) ?? null
			);
			setWatchedMovies((prev) => [...(prev ?? []), watched]);
		} catch (err) {
			if (isExpiredSession(err)) handleExpired();
			else alert('We couldn’t mark this movie as watched. Try again.');
		}
	};

	const deleteMovie = async (movieId: string) => {
		try {
			await axios.delete(
				`${API_BASE_URL}/api/movies/saved/${movieId}`,
				authHeaders()
			);
			const without = (prev: Movie[] | null) =>
				prev?.filter((m) => m.movieId !== movieId) ?? null;
			setSavedMovies(without);
			setWatchedMovies(without);
		} catch (err) {
			if (isExpiredSession(err)) handleExpired();
			else alert('We couldn’t remove this movie. Try again.');
		}
	};

	let home = <Picker {...movieState} />;
	if (loading) {
		home = <Countdown />;
	} else if (movie) {
		home = (
			<MovieDisplay
				movie={movie}
				loggedIn={loggedIn}
				onSave={saveMovie}
				onPickAgain={handleFetchMovie}
				onChangeSeats={clearMovie}
			/>
		);
	}

	const membersOnly = (page: React.ReactNode) =>
		loggedIn ? page : <Navigate to='/auth/login' replace />;

	return (
		<div className='app'>
			<AutoLogoutHandler loggedIn={loggedIn} onTimeout={handleTimeout} />

			<header className='app-header'>
				<Link to='/' className='logo' onClick={clearMovie}>
					Pick Flick
				</Link>
				<nav>
					{loggedIn ? (
						<>
							<NavLink to='/saved-movies'>Saved</NavLink>
							<NavLink to='/watched-movies'>Watched</NavLink>
							<button type='button' onClick={() => endSession(null)}>
								Log out
							</button>
						</>
					) : (
						<>
							<NavLink to='/auth/login'>Log in</NavLink>
							<NavLink to='/auth/register'>Register</NavLink>
						</>
					)}
				</nav>
			</header>

			<Routes>
				<Route path='/' element={home} />
				<Route
					path='/auth/:type'
					element={
						<AuthPage
							notice={notice}
							onLogin={() => {
								setNotice(null);
								setLoggedIn(true);
								navigate('/');
							}}
							onRegister={() => {
								setNotice('You’re registered. Log in to start.');
								navigate('/auth/login');
							}}
						/>
					}
				/>
				<Route
					path='/saved-movies'
					element={membersOnly(
						<SavedMovies
							movies={savedMovies}
							failed={listsFailed}
							onMarkAsWatched={markAsWatched}
							onDeleteMovie={deleteMovie}
						/>
					)}
				/>
				<Route
					path='/watched-movies'
					element={membersOnly(
						<WatchedMovies
							watchedMovies={watchedMovies}
							failed={listsFailed}
							removeWatchedMovie={deleteMovie}
						/>
					)}
				/>
			</Routes>
		</div>
	);
};

export default App;
