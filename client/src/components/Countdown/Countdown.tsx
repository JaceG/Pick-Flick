import React from 'react';
import './Countdown.css';

// The numbered leader that runs before an old film starts
const Countdown: React.FC = () => (
	<main className='hall hall--dark'>
		<div className='screen countdown' aria-hidden='true'>
			<div className='countdown__sweep' />
			<div className='countdown__rings' />
			<span>3</span>
			<span>2</span>
			<span>1</span>
		</div>
		<div className='countdown__text' role='status'>
			<h1>Finding your movie</h1>
			<p>This can take a few seconds.</p>
		</div>
	</main>
);

export default Countdown;
