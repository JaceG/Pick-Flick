import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import InputField from '../../../InputField/InputField';

interface RegistrationFormProps {
	onRegisterSuccess: () => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
	onRegisterSuccess,
}) => {
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [error, setError] = useState<string | null>(null);

	const API_BASE_URL =
		process.env.NODE_ENV === 'production'
			? 'https://pick-flick.onrender.com'
			: 'http://localhost:3001';

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		if (!username || !email || !password || !confirmPassword) {
			setError('All fields are required');
			return;
		}

		if (password !== confirmPassword) {
			setError('Passwords do not match');
			return;
		}

		try {
			await axios.post(`${API_BASE_URL}/api/users/register`, {
				username,
				email,
				password,
			});
			onRegisterSuccess();
		} catch (err) {
			setError(
				(axios.isAxiosError(err) && err.response?.data?.message) ||
					'We couldn’t register you. Try again in a moment.'
			);
		}
	};

	return (
		<form className='ticket lobby__ticket' onSubmit={handleSubmit}>
			<div className='ticket__body'>
				<h1>Register</h1>
				<InputField
					id='username'
					label='Username'
					value={username}
					type='text'
					autoComplete='username'
					onChange={(e) => setUsername(e.target.value)}
				/>
				<InputField
					id='email'
					label='Email'
					value={email}
					type='email'
					autoComplete='email'
					onChange={(e) => setEmail(e.target.value)}
				/>
				<InputField
					id='password'
					label='Password'
					value={password}
					type='password'
					autoComplete='new-password'
					onChange={(e) => setPassword(e.target.value)}
				/>
				<InputField
					id='confirmPassword'
					label='Confirm password'
					value={confirmPassword}
					type='password'
					autoComplete='new-password'
					error={error}
					onChange={(e) => setConfirmPassword(e.target.value)}
				/>
			</div>
			<div className='ticket__stub'>
				<button type='submit' className='button button--large'>
					Register
				</button>
				<p>
					Already have an account? <Link to='/auth/login'>Log in</Link>
				</p>
			</div>
		</form>
	);
};

export default RegistrationForm;
