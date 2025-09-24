import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

export const LoginPage = () => {
	const [username, setUsername] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	// 👇 usamos el contexto
	const { setTrainerName } = useContext(UserContext);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		if (username.trim() === '') {
			setError('Por favor ingrese su nombre');
			return;
		}

		setError('');
		setTrainerName(username.trim()); // 👈 guardamos en el contexto
		navigate('/pokedex'); // 👈 redirige a la Pokédex
	};

	return (
		<div
			style={{
				minHeight: '100vh',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				backgroundImage: `url('/Pokemon.jpg')`, // 👈 imagen de fondo
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
			}}
		>
			<form
				onSubmit={handleSubmit}
				style={{
					background: 'rgba(255, 255, 255, 0.2)', // fondo muy transparente
					backdropFilter: 'blur(10px)', // desenfoque del fondo
					WebkitBackdropFilter: 'blur(10px)', // soporte Safari
					padding: '2rem',
					borderRadius: 12,
					boxShadow: '0 4px 20px rgba(0,0,0,0.3)', // sombra más fuerte
					minWidth: 320,
				}}
			>
				<h2 style={{ marginBottom: 24 }}>Bienvenido a la Pokédex</h2>

				<input
					type="text"
					placeholder="Ingresa tu nombre"
					value={username}
					onChange={(e) => {
						setUsername(e.target.value);
						if (error) setError('');
					}}
					style={{
						width: '100%',
						marginBottom: 12,
						padding: 8,
						borderRadius: 4,
						border: '1px solid #ccc',
					}}
				/>

				{error && (
					<div style={{ color: 'red', marginBottom: 12, fontSize: 14 }}>
						{error}
					</div>
				)}

				<button
					type="submit"
					style={{
						width: '100%',
						padding: 10,
						borderRadius: 4,
						background: '#007bff',
						color: '#fff',
						border: 'none',
						fontWeight: 600,
					}}
				>
					Entrar
				</button>
			</form>
		</div>
	);
};
