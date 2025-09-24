import { useContext, useState, useMemo } from 'react';
import { PokeballIconSmall } from '../../assets/pokeball';
import { Filters } from '../../components/Filters';
import { Pagination } from '../../components/Pagination';
import { PokemonList } from '../../components/PokemonList';
import { PokemonContext } from '../../context/PokemonContext';
import { UserContext } from '../../context/UserContext';
import { usePagination } from '../../hooks/usePagination';
import { useNavigate } from 'react-router-dom';
import styles from './styles.module.scss';

export const Home = () => {
	const { pokemonsFiltered, resetFilters } = useContext(PokemonContext);
	const { logout } = useContext(UserContext);
	const { page, nextPage, previousPage, changePage } = usePagination();
	const [searchName, setSearchName] = useState('');
	const navigate = useNavigate();
	const perPage = 12;

	const filteredByName = useMemo(() => {
		if (!searchName.trim()) return pokemonsFiltered;
		if (!pokemonsFiltered) return [];
		return pokemonsFiltered.filter((poke) =>
			poke.name.toLowerCase().includes(searchName.trim().toLowerCase()),
		);
	}, [searchName, pokemonsFiltered]);

	return (
		<div className={styles.home}>
			{/* Header con botón de inicio, logo y logout */}
			<div className={styles.logoContainer}>
				<button
					className={styles.homeButton}
					onClick={() => {
						navigate('/pokedex?page=1');
						setSearchName('');
						if (typeof resetFilters === 'function') resetFilters();
					}}
				>
					Inicio
				</button>

				<div className={styles.logoContent}>
					<PokeballIconSmall />
					<span className={styles.logoText}>Pokédex</span>
				</div>

				<button className={styles.logoutButton} onClick={logout}>
					Cerrar sesión
				</button>
			</div>

			{/* Barra de búsqueda y filtros */}
			<div className={styles.searchBarContainer}>
				<Filters changePage={changePage} />
				<input
					type="text"
					placeholder="Buscar por nombre..."
					value={searchName}
					onChange={(e) => setSearchName(e.target.value)}
					className={styles.searchBar}
				/>
			</div>

			{/* Lista de Pokémon */}
			<PokemonList page={page} perPage={perPage} pokemons={filteredByName} />

			{/* Paginación */}
			<Pagination
				page={page}
				perPage={perPage}
				nextPage={nextPage}
				previousPage={previousPage}
				maxItems={filteredByName?.length || 0}
			/>
		</div>
	);
};
