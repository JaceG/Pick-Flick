import React from 'react';
import './RangeSlider.css';

interface RangeSliderProps {
	label: string;
	min: number;
	max: number;
	step?: number;
	range: [number, number];
	setRange: (range: [number, number]) => void;
	summary: string; // The range in words, shown beside the label
	formatValue: (value: number) => string; // One end, for screen readers
}

const RangeSlider: React.FC<RangeSliderProps> = ({
	label,
	min,
	max,
	step = 1,
	range: [low, high],
	setRange,
	summary,
	formatValue,
}) => {
	const percent = (value: number) => (value - min) / (max - min);
	const inputProps = { type: 'range', min, max, step };

	return (
		<div className='range' role='group' aria-label={label}>
			<div className='range__text'>
				<span>{label}</span>
				<strong>{summary}</strong>
			</div>
			<div
				className='range__track'
				style={
					{
						'--low': percent(low),
						'--high': percent(high),
					} as React.CSSProperties
				}>
				<input
					{...inputProps}
					value={low}
					aria-label={`${label} from`}
					aria-valuetext={formatValue(low)}
					// Keeps this handle reachable when both sit at the far end
					style={{ zIndex: percent(low) > 0.5 ? 2 : 1 }}
					onChange={(e) =>
						setRange([Math.min(Number(e.target.value), high), high])
					}
				/>
				<input
					{...inputProps}
					value={high}
					aria-label={`${label} to`}
					aria-valuetext={formatValue(high)}
					style={{ zIndex: percent(low) > 0.5 ? 1 : 2 }}
					onChange={(e) =>
						setRange([low, Math.max(Number(e.target.value), low)])
					}
				/>
			</div>
		</div>
	);
};

export default RangeSlider;
