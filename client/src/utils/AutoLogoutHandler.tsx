import React, { useEffect } from 'react';

interface AutoLogoutHandlerProps {
	loggedIn: boolean;
	onTimeout: () => void;
}

const AutoLogoutHandler: React.FC<AutoLogoutHandlerProps> = ({
	loggedIn,
	onTimeout,
}) => {
	useEffect(() => {
		if (!loggedIn) return;

		let activityTimer: ReturnType<typeof setTimeout>;

		// Function to reset the activity timer
		const resetActivityTimer = () => {
			clearTimeout(activityTimer);
			activityTimer = setTimeout(onTimeout, 60 * 60 * 1000); // 1 hour of inactivity
		};

		window.addEventListener('mousemove', resetActivityTimer);
		window.addEventListener('keydown', resetActivityTimer);
		resetActivityTimer(); // Start the timer

		return () => {
			clearTimeout(activityTimer);
			window.removeEventListener('mousemove', resetActivityTimer);
			window.removeEventListener('keydown', resetActivityTimer);
		};
	}, [loggedIn, onTimeout]);

	return null; // This component doesn’t render anything
};

export default AutoLogoutHandler;
