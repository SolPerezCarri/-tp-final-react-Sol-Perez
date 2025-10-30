import React, { useContext } from "react";
import { PokemonContext } from "../Context/PokemonContext";
import { Card } from "./Card";
import { Loader } from "./Loader";

export const PokemonsList = () => {
  const { allPokemons, onClickLoadMore } = useContext(PokemonContext);

  return (
    <>
      <div className="card-list-pokemon container">
        {allPokemons.map((pokemon) => (
          <Card pokemon={pokemon} key={pokemon.id} />
        ))}
      </div>

   <div className="load-more-container">
        <button className="btn-load-more" onClick={onClickLoadMore}>
          Cargar más
        </button>
      </div>

    </>
  );
};
