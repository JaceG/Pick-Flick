import React from 'react';
import './GenreButton.css';

interface GenreButtonProps {
	option: { id: string; name: string };
	handleGenreClick: (genreId: string) => void;
	isSelected: boolean;
	offset: number; // Distance from the aisle, -1 to 1, which curves the row
}

const GenreButton: React.FC<GenreButtonProps> = ({
	option,
	handleGenreClick,
	isSelected,
	offset,
}) => (
	<button
		type='button'
		className='seat'
		style={{ '--lift': offset * offset } as React.CSSProperties}
		onClick={() => handleGenreClick(option.id)}
		aria-pressed={isSelected}>
		{isSelected && (
			<svg viewBox='0 0 16 16' width='16' height='16' aria-hidden='true'>
				<path
					d='M3 8.5l3.4 3.4L13 5'
					fill='none'
					stroke='currentColor'
					strokeWidth='2.6'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
			</svg>
		)}
		{option.name}
	</button>
);

export default GenreButton;
