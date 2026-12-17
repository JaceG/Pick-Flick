import React from 'react';
import './InputField.css';

interface InputFieldProps {
	id: string;
	type: string;
	value: string;
	label: string;
	autoComplete: string;
	error?: string | null;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField: React.FC<InputFieldProps> = ({
	id,
	type,
	value,
	label,
	autoComplete,
	error,
	onChange,
}) => (
	<div className='field'>
		<label htmlFor={id}>{label}</label>
		<input
			id={id}
			type={type}
			value={value}
			autoComplete={autoComplete}
			aria-invalid={!!error}
			aria-describedby={error ? `${id}-error` : undefined}
			onChange={onChange}
		/>
		{error && (
			<p id={`${id}-error`} className='form-error' role='alert'>
				{error}
			</p>
		)}
	</div>
);

export default InputField;
