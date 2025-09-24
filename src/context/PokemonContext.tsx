import axios from 'axios';
import { createContext, useEffect, useState, useMemo } from 'react';
import {
	AllPokemonsResult,
	PokemonsByTypeResult,
	PokeType,
} from '../interfaces/types';
import { IResult } from '../interfaces/interfaces';

interface ContextProps {
	types: PokeType[];
	filterSelected: PokeType;
	pokemonsFiltered: IResult[] | null;
	changeTypeSelected: (type: PokeType) => void;
	resetFilters: () => void; // 👈 nueva función expuesta
}

export const PokemonContext = createContext<ContextProps>({} as ContextProps);

const PokemonProvider = ({ children }: any) => {
	const allPokemonsUrl =
		'https://pokeapi.co/api/v2/pokemon?limit=10000&offset=0';

	const defaultState: PokeType = {
		name: 'All',
		url: allPokemonsUrl,
	};

	const [allPokemons, setAllPokemons] = useState<IResult[] | null>(null);
	const [pokemonsFiltered, setPokemonsFiltered] = useState<IResult[] | null>(
		null,
	);

	const [types, setTypes] = useState([defaultState]);
	const [filterSelected, setFilterSelected] = useState(defaultState);

	const changeTypeSelected = async (type: PokeType) => {
		setFilterSelected(type);

		const { data } = await axios.get(type?.url!);
		let pokemons: IResult[] = [];
		if (data?.pokemon) {
			pokemons = data.pokemon.map(
				({ pokemon }: PokemonsByTypeResult) => pokemon,
			);
		}

		type.name !== 'All'
			? setPokemonsFiltered(pokemons)
			: setPokemonsFiltered(allPokemons);
	};

	// 👇 Nueva función para resetear filtros
	const resetFilters = () => {
		setFilterSelected(defaultState);
		setPokemonsFiltered(allPokemons);
	};

	const getPokemonsType = async () => {
		const { data } = await axios.get('https://pokeapi.co/api/v2/type');
		setTypes([...types, ...data.results]);
	};

	const getAllPokemons = async () => {
		const { data } = await axios.get(allPokemonsUrl);
		let pokemons: IResult[] = data?.results || [];
		setAllPokemons(pokemons);
		setPokemonsFiltered(pokemons);
	};

	useEffect(() => {
		getPokemonsType();
		getAllPokemons();
	}, []);

	const value = useMemo(
		() => ({
			types,
			filterSelected,
			pokemonsFiltered,
			changeTypeSelected,
			resetFilters, // 👈 expuesto en el contexto
		}),
		[types, filterSelected, pokemonsFiltered, allPokemons],
	);

	return (
		<PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>
	);
};

export default PokemonProvider;
