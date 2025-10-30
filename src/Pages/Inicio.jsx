import React from "react";
import { Link } from "react-router-dom";
import "./Inicio.css";

export const Inicio = () => {

  return (
    <div className="inicio-container">
      <h1 className="inicio-titulo">¡Bienvenido al Mundo Pokémon! ⚡</h1>

      <p className="inicio-texto">
        ¿Estás cansado de ser el del grupo que solo conoce a <strong>Pikachu</strong>?   
        ¿Lo único que recordás es al <strong>Equipo Rocket</strong> gritando "¡despega de nuevo!"? 
      </p>

      <p className="inicio-texto">
        Entonces esta página es para <strong>vos</strong>.  
        Acá vas a poder encontrar toda la información que necesitás para, por fin,  
        encajar en tu grupo de amigos y convertirte en un verdadero maestro Pokémon. 
      </p>

      <p className="inicio-texto">
        Esta web está pensada especialmente para todos los <strong>inexpertos </strong>  
         en el mundo Pokémon que quieren aprender y divertirse.  
        ¡Así que preparate, porque tu aventura está por comenzar! 
      </p>

      <Link to="/pokemon" className="boton-comenzar">
        ¡Comenzar ahora!
      </Link>
    </div>
  );
};

