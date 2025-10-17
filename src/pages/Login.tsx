import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
	const [login, setLogin] = useState('');
	const [password, setPassword] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		try {
			const res = await fetch('http://localhost:3000/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ identifier: login, password }),
			});

			if (!res.ok) {
				throw new Error('Błąd logowania');
			}

			const data = await res.json();
			localStorage.setItem('token', data.token);
			localStorage.setItem('refreshToken', data.refreshToken);
			navigate('/dashboard'); // zmień na odpowiednią stronę
		} catch (err) {
			alert('Niepoprawny login lub hasło');
		}
	};

	return (
		<div>
			<h2>Logowanie</h2>
			<form onSubmit={handleSubmit}>
				<input
					type='text'
					placeholder='Login'
					value={login}
					onChange={(e) => setLogin(e.target.value)}
				/>
				<input
					type='password'
					placeholder='Hasło'
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				<button type='submit'>Zaloguj się</button>
			</form>
		</div>
	);
};

export default Login;
