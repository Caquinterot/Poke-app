import { PokemonCard } from "../PokemonCard";

import styles from "./styles.module.scss";


import { IResult } from "../../interfaces/interfaces";

interface Props {
  pokemons?: IResult[] | null;
  page: number;
  perPage: number;
}

export const PokemonList = ({ pokemons, page, perPage }: Props) => {
  return (
    <div className={styles.pokemons}>
      {pokemons
        ?.slice((page - 1) * perPage, (page - 1) * perPage + perPage)
        .map((pokemon) => (
          <PokemonCard key={pokemon.url} url={pokemon.url} />
        ))}
    </div>
  );
};
