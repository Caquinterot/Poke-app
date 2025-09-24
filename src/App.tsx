import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from './context/UserContext';
import { LoginPage } from './pages/LoginPage';
import { Home } from './pages/Home';
import { PokeDetail } from './pages/PokeDetail';
import { NotFound } from './components/NotFound';

function App() {
	const { trainerName } = useContext(UserContext);

	// Mientras se carga el estado desde localStorage
	if (trainerName === null) {
		return <div>Cargando sesión...</div>;
	}

	return (
		<BrowserRouter>
			<Routes>
				{/* Ruta raíz → Login o redirección a Pokédex */}
				<Route
					path="/"
					element={
						trainerName === '' ? (
							<LoginPage />
						) : (
							<Navigate to="/pokedex" replace />
						)
					}
				/>

				{/* Pokédex principal */}
				<Route
					path="/pokedex"
					element={trainerName === '' ? <Navigate to="/" replace /> : <Home />}
				/>

				{/* Detalle de Pokémon */}
				<Route
					path="/pokedex/pokemon/:pokeId"
					element={
						trainerName === '' ? <Navigate to="/" replace /> : <PokeDetail />
					}
				/>

				{/* Ruta comodín */}
				<Route path="*" element={<NotFound />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
