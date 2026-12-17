import React from 'react';
import { useParams } from 'react-router-dom';
import './AuthPage.css';
import RegistrationForm from '../Registration/RegistrationForm/RegistrationForm';
import LoginForm from '../Login/LoginForm/LoginForm';

interface AuthPageProps {
	notice: string | null; // Why the visitor was sent to log in
	onLogin: () => void;
	onRegister: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({
	notice,
	onLogin,
	onRegister,
}) => {
	const { type } = useParams<{ type: string }>(); // Get the `type` parameter from the URL

	return (
		<main className='lobby'>
			{type === 'register' ? (
				<RegistrationForm onRegisterSuccess={onRegister} />
			) : (
				<>
					{notice && (
						<p className='notice' role='status'>
							{notice}
						</p>
					)}
					<LoginForm onLogin={onLogin} />
				</>
			)}
		</main>
	);
};

export default AuthPage;
