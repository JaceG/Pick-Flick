export interface StreamingOption {
	link: string;
	service: {
		name?: string; // Missing on movies saved before names were stored
		imageSet?: {
			lightThemeImage?: string;
			darkThemeImage?: string;
		};
	};
}

export interface Movie {
	movieId: string;
	title: string;
	poster?: string;
	genres: string[];
	releaseYear?: string;
	synopsis?: string;
	runtime?: number;
	cast?: string[];
	directors?: string[];
	producers?: string[];
	streaming?: StreamingOption[];
}

// A movie as returned by the random picker, before it is saved
export interface PickedMovie extends Omit<Movie, 'movieId'> {
	imdbId: string;
	language: string;
	backdrop?: string | null;
}
