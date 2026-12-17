import React from 'react';
import GenreButton from '../GenreButton/GenreButton';
import RangeSlider from '../RangeSlider/RangeSlider';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { genreOptions } from '../../../constants/genreOptions';
import { formatRuntime } from '../../utils/formatRuntime';
import { useMovieState } from '../../hooks/useMovieState';
import './Picker.css';

const MAX_RUNTIME = 360;
const CURRENT_YEAR = new Date().getFullYear();

const languageOptions = [
	{ code: 'any', name: 'Any language' },
	{ code: 'en', name: 'English' },
	{ code: 'es', name: 'Spanish' },
	{ code: 'zh', name: 'Chinese' },
	{ code: 'fr', name: 'French' },
	{ code: 'de', name: 'German' },
	{ code: 'hi', name: 'Hindi' },
	{ code: 'ar', name: 'Arabic' },
	{ code: 'ru', name: 'Russian' },
	{ code: 'pt', name: 'Portuguese' },
	{ code: 'ja', name: 'Japanese' },
];

// Front to back: each row sits closer to you, so its seats are bigger
const seatRows = [
	{ seats: genreOptions.slice(0, 6), scale: 0.742, aisle: true },
	{ seats: genreOptions.slice(6, 12), scale: 0.888, aisle: true },
	{ seats: genreOptions.slice(12), scale: 1, aisle: false },
];

const summarizeRuntime = ([low, high]: [number, number]) => {
	if (low === high) return formatRuntime(low);
	if (low === 0 && high === MAX_RUNTIME) return 'Any length';
	if (low === 0) return `Up to ${formatRuntime(high)}`;
	if (high === MAX_RUNTIME) return `Over ${formatRuntime(low)}`;
	return `${formatRuntime(low)} to ${formatRuntime(high)}`;
};

type PickerProps = Pick<
	ReturnType<typeof useMovieState>,
	| 'error'
	| 'selectedGenres'
	| 'setSelectedGenres'
	| 'yearRange'
	| 'setYearRange'
	| 'runtimeRange'
	| 'setRuntimeRange'
	| 'selectedLanguage'
	| 'setSelectedLanguage'
	| 'handleFetchMovie'
>;

const Picker: React.FC<PickerProps> = ({
	error,
	selectedGenres,
	setSelectedGenres,
	yearRange,
	setYearRange,
	runtimeRange,
	setRuntimeRange,
	selectedLanguage,
	setSelectedLanguage,
	handleFetchMovie,
}) => {
	const toggleGenre = (genreId: string) =>
		setSelectedGenres((prev) =>
			prev.includes(genreId)
				? prev.filter((id) => id !== genreId)
				: [...prev, genreId]
		);

	const [title, text] = {
		none: [
			'Where are you sitting tonight?',
			'Each seat is a genre. The movie will fit every seat you take.',
		],
		'no-match': [
			'No movie fits all of that',
			selectedGenres.length
				? 'Give up a seat, widen the years or allow a longer runtime.'
				: 'Widen the years or allow a longer runtime.',
		],
		failed: [
			'We couldn’t get a movie',
			'Your seats are saved. Try again in a moment.',
		],
	}[error ?? 'none'];

	return (
		<main className='hall'>
			<form
				className='picker'
				onSubmit={(e) => {
					e.preventDefault();
					handleFetchMovie();
				}}>
				<div
					className='picker__question'
					role={error ? 'alert' : undefined}>
					<h1>{title}</h1>
					<p>{text}</p>
				</div>
				<div className='picker__seats' role='group' aria-label='Genres'>
					{seatRows.map(({ seats, scale, aisle }) => (
						<div
							key={scale}
							className={`seat-row${aisle ? ' seat-row--aisle' : ''}`}
							style={
								{ '--row-scale': scale } as React.CSSProperties
							}>
							{seats.map((option, i) => (
								<GenreButton
									key={option.id}
									option={option}
									handleGenreClick={toggleGenre}
									isSelected={selectedGenres.includes(
										option.id
									)}
									offset={
										(2 * i) / (seats.length - 1) - 1
									}
								/>
							))}
						</div>
					))}
				</div>
				<div className='picker__controls'>
					<RangeSlider
						label='Years'
						min={1900}
						max={CURRENT_YEAR}
						range={yearRange}
						setRange={setYearRange}
						summary={[...new Set(yearRange)].join(' to ')}
						formatValue={String}
					/>
					<RangeSlider
						label='Runtime'
						min={0}
						max={MAX_RUNTIME}
						step={10}
						range={runtimeRange}
						setRange={setRuntimeRange}
						summary={summarizeRuntime(runtimeRange)}
						formatValue={formatRuntime}
					/>
					<LanguageSelector
						selectedLanguage={selectedLanguage}
						setSelectedLanguage={setSelectedLanguage}
						languageOptions={languageOptions}
					/>
					<button type='submit' className='button button--large'>
						Find me a movie
					</button>
				</div>
			</form>
		</main>
	);
};

export default Picker;
