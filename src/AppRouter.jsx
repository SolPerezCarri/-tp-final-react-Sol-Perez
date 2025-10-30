import React from 'react'
import { Navigate, Route, Router, Routes } from 'react-router-dom'
import { Navigation } from './componentes/Navigation'
import { Buscador, Inicio, PagPokemon, } from './Pages'
import { PokemonsList } from './componentes'

export const AppRouter = () => {
  return ( <Routes>
    <Route path='/' element ={<Navigation />}>
    <Route index element={<Inicio />} />
<Route path='pokemon/:id' element={<PagPokemon />} />
<Route path='pokemon' element={<PokemonsList />} />
<Route path='Buscador' element={<Buscador />} />
    </Route>
    <Route path='*' element={<Navigate to="/" />} />
  </Routes>
  )
}
