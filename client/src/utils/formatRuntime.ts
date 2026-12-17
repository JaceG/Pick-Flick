const NBSP = ' '; // Keeps a runtime on one line

export const formatRuntime = (minutes: number): string => {
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;
	if (!hours) return `${rest}${NBSP}min`;
	if (!rest) return `${hours}${NBSP}${hours === 1 ? 'hour' : 'hours'}`;
	return [hours, 'hr', rest, 'min'].join(NBSP);
};
