# 🧩 Pokedex React – Trabajo Final

Una aplicación web desarrollada en **React** que muestra un listado de Pokémon obtenidos desde la **PokeAPI**.  
Permite buscar, explorar y ver el detalle de cada Pokémon con información visual y estadísticas.

---

## 🚀 Tecnologías utilizadas

- ⚛️ **React**
- 🧭 **React Router DOM**
- **JavaScript**
- 🎨 **CSS**
- ⚡ **Vite**
- 🌐 **PokeAPI**

---

## ✨ Características principales

- 📋 Listado de Pokémon cargados dinámicamente desde la API.
- 🔎 Búsqueda de Pokémon por nombre.
- 🧭 Navegación entre páginas con **React Router**.
- 📖 Página de detalle con imagen, tipos, peso, altura y estadísticas.
- ➕ Función **“Cargar más”** para mostrar más Pokémon sin recargar la página.
- 📱 Diseño **responsive** adaptable a todos los dispositivos.
- 🎨 Fondo dinámico: fondo especial en la página de inicio y fondo claro en las demás vistas.

---

## ⚙️ Instalación y ejecución

1. Cloná el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/pokedex-react.git
   Accedé al directorio del proyecto:
   ```

cd pokedex-react

Instalá las dependencias:

npm install

Iniciá el servidor de desarrollo:

npm run dev

Abrí tu navegador en http://localhost:5173

📁 Estructura del proyecto

src/
├── componentes/
│ ├── Navigation.jsx
│ ├── Card.jsx
│ ├── Loader.jsx
│ └── PokemonList.jsx
├── Context/
│ └── PokemonContext.jsx
└── PokemonProvider.jsx
├── helper/
│ └── helper.js
├── pages/
│ ├── Inicio.jsx
│ ├── Buscador.jsx
│ ├── PagPokemon.jsx
│ └── ...

📡 API utilizada
Datos obtenidos desde la PokeAPI
Endpoints principales utilizados:

bash
Copiar código
https://pokeapi.co/api/v2/pokemon
https://pokeapi.co/api/v2/pokemon/{id}

👩‍💻 Autor
Sol Perez
📅 2025 – Diplomatura en Desarrollo Web Full Stack (UTNBA)
