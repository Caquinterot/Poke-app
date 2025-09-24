import React from 'react';
import { useParams } from 'react-router-dom';
import { PokemonDetail } from '../../components/PokemonDetail';
import { usePokemon } from '../../hooks/usePokemon';
import { NotFound } from '../../components/NotFound';

export const PokeDetail = () => {
	const { pokeId } = useParams();
	const { pokemon } = usePokemon('', pokeId);
	const [notFound, setNotFound] = React.useState(false);
	const [loading, setLoading] = React.useState(true);

	React.useEffect(() => {
		setLoading(true);
		setNotFound(false);
		const fetchData = async () => {
			try {
				const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeId}`);
				if (!res.ok) {
					setNotFound(true);
				}
			} catch {
				setNotFound(true);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, [pokeId]);

	if (loading)
		return (
			<div style={{ textAlign: 'center', padding: '4rem' }}>Cargando...</div>
		);
	if (notFound) return <NotFound />;
	if (!pokemon)
		return (
			<div style={{ textAlign: 'center', padding: '4rem' }}>Cargando...</div>
		);
	return <PokemonDetail pokemon={pokemon} />;
};
