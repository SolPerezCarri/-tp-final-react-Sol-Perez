import React, { useContext } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { PokemonContext } from "../Context/PokemonContext";
import { Footer } from "./Footer";

export const Navigation = () => {
  const { onInputChange, valueSearch, onResetForm } =
    useContext(PokemonContext);
  const navigate = useNavigate();


  const onSearchSubmit = (e) => {
    e.preventDefault();

    if (valueSearch.trim() === "") return;

    navigate("/buscador", {
      state: valueSearch,
    });

    onResetForm();
  };
const location = useLocation(); 

  return (
    <>
      <header className="container">
        <Link to="/" className="logo">
          <img src="/public/img/logo pokedex.png" alt="Logo pokedex" />
        </Link>
        <form onSubmit={onSearchSubmit}>
          <div className="form-group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="icon-search"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
            <input 
            type="search" 
            name="valueSearch" 
            value={valueSearch} 
            onChange={onInputChange} 
            placeholder="Buscar nombre de Pokemon" 
            autoComplete="off" />
          </div>
          <button className="boton-search">Buscar</button>
        </form>
      </header>
      <main 
      className={
    location.pathname === "/" ? "main-layout home-bg" : "main-layout light-bg"
  }
>
  <Outlet />
</main>
     <Footer />
    </>
  );
};
