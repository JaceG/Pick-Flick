import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import InputField from '../../../InputField/InputField';

interface LoginFormProps {
	onLogin: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState<string | null>(null);

	// Set the API base URL dynamically based on the environment
	const API_BASE_URL =
		process.env.NODE_ENV === 'production'
			? 'https://pick-flick.onrender.com'
			: 'http://localhost:3001';

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		try {
			const response = await axios.post(
				`${API_BASE_URL}/api/users/login`,
				{
					username,
					password,
				}
			);

			const token = response.data.data.token; // Match the backend structure
			if (!token) {
				throw new Error('No token provided in the response');
			}

			localStorage.setItem('token', token);
			onLogin();
		} catch (err) {
			setError(
				(axios.isAxiosError(err) && err.response?.data?.message) ||
					'We couldn’t log you in. Try again in a moment.'
			);
		}
	};

	return (
		<form className='ticket lobby__ticket' onSubmit={handleLogin}>
			<div className='ticket__body'>
				<h1>Log in</h1>
				<InputField
					id='username'
					type='text'
					value={username}
					label='Username'
					autoComplete='username'
					onChange={(e) => setUsername(e.target.value)}
				/>
				<InputField
					id='password'
					type='password'
					value={password}
					label='Password'
					autoComplete='current-password'
					error={error}
					onChange={(e) => setPassword(e.target.value)}
				/>
			</div>
			<div className='ticket__stub'>
				<button type='submit' className='button button--large'>
					Log in
				</button>
				<p>
					New here? <Link to='/auth/register'>Register</Link>
				</p>
			</div>
		</form>
	);
};

export default LoginForm;
