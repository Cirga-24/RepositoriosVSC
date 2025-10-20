
document.addEventListener('DOMContentLoaded', () => {
    const pokemonList = document.getElementById('pokemon-list');
    const searchInput = document.getElementById('search-input');

    const fetchPokemonData = async () => {
        try {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=150');
            const data = await response.json();
            displayPokemon(data.results);
        } catch (error) {
            console.error('Error fetching Pokémon data:', error);
        }
    };

    const displayPokemon = (pokemonArray) => {
        pokemonList.innerHTML = '';
        pokemonArray.forEach(pokemon => {
            const listItem = document.createElement('li');
            listItem.textContent = pokemon.name;
            pokemonList.appendChild(listItem);
        });
    };

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredPokemon = Array.from(pokemonList.children).filter(pokemon => 
            pokemon.textContent.toLowerCase().includes(searchTerm)
        );
        pokemonList.innerHTML = '';
        filteredPokemon.forEach(pokemon => {
            pokemonList.appendChild(pokemon);
        });
    });

    fetchPokemonData();
});