import React from 'react';
import PlaceholderPoster from '../../../../assets/img/placeholder.jpg';
import StreamingLinks from '../StreamingLinks/StreamingLinks';
import { Movie } from '../../types/Movie';
import './MovieTicket.css';

interface MovieTicketProps {
	movie: Movie;
	torn?: boolean; // A watched movie: its stub has been torn off
	children: React.ReactNode; // The buttons
}

const MovieTicket: React.FC<MovieTicketProps> = ({ movie, torn, children }) => (
	<li className={`ticket movie-ticket${torn ? ' ticket--torn' : ''}`}>
		<div className='ticket__body'>
			<img src={movie.poster || PlaceholderPoster} alt='' />
			<div className='movie-ticket__text'>
				<h2>{movie.title}</h2>
				<p className='ticket__facts'>
					{[movie.releaseYear, movie.genres?.join(', ')]
						.filter(Boolean)
						.join('. ')}
				</p>
				{torn ? children : <StreamingLinks streaming={movie.streaming} />}
			</div>
		</div>
		{!torn && <div className='ticket__stub'>{children}</div>}
	</li>
);

export default MovieTicket;
