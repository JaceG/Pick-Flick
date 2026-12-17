import React from 'react';
import { StreamingOption } from '../../types/Movie';
import './StreamingLinks.css';

const StreamingLinks: React.FC<{ streaming?: StreamingOption[] | null }> = ({
	streaming,
}) => (
	<div className='streaming'>
		<p>Watch it on</p>
		{streaming?.length ? (
			<ul>
				{streaming.map(({ link, service }, i) => (
					<li key={i}>
						<a href={link} target='_blank' rel='noopener noreferrer'>
							{service.name || (
								<img
									src={service.imageSet?.lightThemeImage}
									alt={`Streaming option ${i + 1}`}
								/>
							)}
						</a>
					</li>
				))}
			</ul>
		) : (
			<strong>Not streaming right now</strong>
		)}
	</div>
);

export default StreamingLinks;
