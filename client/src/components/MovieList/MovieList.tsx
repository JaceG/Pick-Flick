import React from 'react';
import { Link } from 'react-router-dom';
import './MovieList.css';

interface MovieListProps {
	title: string;
	count?: number; // undefined until the movies load
	failed: boolean;
	compact?: boolean;
	emptyTitle: string;
	emptyText: string;
	children: React.ReactNode;
}

const MovieList: React.FC<MovieListProps> = ({
	title,
	count,
	failed,
	compact,
	emptyTitle,
	emptyText,
	children,
}) => {
	if (count === 0) {
		return (
			<main className='lobby'>
				<div className='ticket lobby__ticket'>
					<div className='ticket__body'>
						<h1>{emptyTitle}</h1>
						<p>{emptyText}</p>
					</div>
					<div className='ticket__stub'>
						<Link to='/' className='button button--large'>
							Find me a movie
						</Link>
					</div>
				</div>
			</main>
		);
	}

	return (
		<main className='lobby lobby--dark movie-list'>
			<h1>{title}</h1>
			{count === undefined ? (
				<p role='status'>
					{failed
						? 'We couldn’t load your movies. Refresh the page to try again.'
						: 'Loading your movies'}
				</p>
			) : (
				<ul className={compact ? 'movie-list--compact' : undefined}>
					{children}
				</ul>
			)}
		</main>
	);
};

export default MovieList;
