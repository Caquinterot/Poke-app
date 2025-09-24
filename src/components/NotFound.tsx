import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound = () => {
	return (
		<div style={{ textAlign: 'center', padding: '4rem' }}>
			<h1>404 - Página no encontrada</h1>
			<p>Lo sentimos, no pudimos encontrar lo que buscabas.</p>
			<Link to="/" style={{ color: '#007bff', textDecoration: 'underline' }}>
				Volver al inicio
			</Link>
		</div>
	);
};
