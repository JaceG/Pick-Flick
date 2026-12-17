import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PlaceholderPoster from '../../../../assets/img/placeholder.jpg';
import languageMap from '../../../constants/languageMap';
import StreamingLinks from '../StreamingLinks/StreamingLinks';
import { PickedMovie } from '../../types/Movie';
import { formatRuntime } from '../../utils/formatRuntime';
import './MovieDisplay.css';

interface MovieDisplayProps {
	movie: PickedMovie;
	loggedIn: boolean;
	onSave: (movie: PickedMovie) => Promise<string | null>; // An error, or null
	onPickAgain: () => void;
	onChangeSeats: () => void;
}

const MovieDisplay: React.FC<MovieDisplayProps> = ({
	movie,
	loggedIn,
	onSave,
	onPickAgain,
	onChangeSeats,
}) => {
	const titleRef = useRef<HTMLHeadingElement>(null);
	const [saving, setSaving] = useState(false);
	const [saveError, setSaveError] = useState<string | null>(null);

	// The page swaps without loading, so tell screen readers what arrived
	useEffect(() => {
		titleRef.current?.focus({ preventScroll: true });
	}, []);

	const handleSave = async () => {
		setSaving(true);
		setSaveError(await onSave(movie));
		setSaving(false);
	};

	const poster = movie.poster || PlaceholderPoster;
	const credits = [
		['Cast', movie.cast],
		['Director', movie.directors],
		['Producers', movie.producers],
	] as const;

	return (
		<main className='hall hall--dark hall--feature'>
			<div className='screen feature'>
				{(movie.backdrop || movie.poster) && (
					<img
						src={movie.backdrop || movie.poster}
						className={movie.backdrop ? '' : 'feature__poster'}
						alt=''
					/>
				)}
			</div>
			<article className='ticket result'>
				<div className='ticket__body'>
					<img src={poster} alt={`Poster for ${movie.title}`} />
					<div className='result__title'>
						<h1 ref={titleRef} tabIndex={-1}>
							{movie.title}
						</h1>
						<p className='ticket__facts'>
							{[
								movie.genres.join(', '),
								movie.releaseYear,
								movie.runtime && formatRuntime(movie.runtime),
								languageMap[movie.language] || movie.language,
							]
								.filter(Boolean)
								.join('. ')}
						</p>
					</div>
					<div className='result__story'>
						{movie.synopsis && <p>{movie.synopsis}</p>}
						<dl>
							{credits.map(
								([role, names]) =>
									!!names?.length && (
										<React.Fragment key={role}>
											<dt>{role}</dt>
											<dd>{names.join(', ')}</dd>
										</React.Fragment>
									)
							)}
						</dl>
					</div>
				</div>
				<div className='ticket__stub'>
					<StreamingLinks streaming={movie.streaming} />
					<div className='result__actions'>
						{saveError && (
							<p className='form-error' role='alert'>
								{saveError}
							</p>
						)}
						{loggedIn ? (
							<button
								type='button'
								className='button'
								disabled={saving}
								onClick={handleSave}>
								Save movie
							</button>
						) : (
							<Link to='/auth/login' className='button'>
								Log in to save
							</Link>
						)}
						<button
							type='button'
							className='button button--outline'
							onClick={onPickAgain}>
							Pick again
						</button>
						<button
							type='button'
							className='link-button'
							onClick={onChangeSeats}>
							Change seats
						</button>
					</div>
				</div>
			</article>
		</main>
	);
};

export default MovieDisplay;
