import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { Card } from "../componentes";
import { PokemonContext } from "../Context/PokemonContext";

export const Buscador = () => {
  const location = useLocation();
  const { totalPokemones } = useContext(PokemonContext);

 
 const searchTerm = location.state ? location.state.toLowerCase() : "";

  const filteredPokemons = totalPokemones.filter((pokemon) =>
    // pokemon.name.includes(location.state.toLowerCase())
   pokemon.name.includes(searchTerm)
  );
  return (
//     <div className="container">
//       <p className="p-search">
//         Se econtraron <span>{filteredPokemons.length}</span> resultados:
//       </p>
//       <div className="card-list-pokemon container">
//         {filteredPokemons.map((pokemon) => (
//           <Card pokemon={pokemon} key={pokemon.id} />
//         ))}
//       </div>
//     </div>
//   );
// };


<div className='container'>
      {searchTerm === "" ? (
        <p className='p-search'>Usá el buscador para encontrar un Pokémon 🔍</p>
      ) : (
        <>
          <p className='p-search'>
            Se encontraron <span>{filteredPokemons.length}</span> resultados:
          </p>

          <div className='card-list-pokemon container'>
            {filteredPokemons.map(pokemon => (
              <Card pokemon={pokemon} key={pokemon.id} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};