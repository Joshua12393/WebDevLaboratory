// app/page.tsx

async function getPokemonDetails(id: number) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!response.ok) throw new Error('Failed to fetch');
    const details = await response.json();
    
    return {
        name: details.name,
        image: details.sprites.other['official-artwork']?.front_default || details.sprites.front_default,
        height: details.height / 10,
        weight: details.weight / 10,
        id: details.id
    };
}

export default async function Home() {
    // Fetch first 20 Pokemon
    const pokemonIds = Array.from({ length: 20 }, (_, i) => i + 1);
    const pokemons = await Promise.all(pokemonIds.map(id => getPokemonDetails(id)));
    
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-4xl font-bold text-center mb-8 text-red-600">
                Pokémon Pokédex
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {pokemons.map((pokemon) => (
                    <div key={pokemon.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                        <div className="bg-gray-50 p-4 text-center">
                            <img 
                                src={pokemon.image} 
                                alt={pokemon.name}
                                className="w-32 h-32 object-contain mx-auto"
                            />
                        </div>
                        <div className="p-4">
                            <h2 className="text-xl font-bold capitalize text-center mb-3">
                                #{pokemon.id} {pokemon.name}
                            </h2>
                            <div className="space-y-2">
                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold text-gray-600">Height:</span>
                                    <span className="text-gray-800">{pokemon.height} m</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-gray-600">Weight:</span>
                                    <span className="text-gray-800">{pokemon.weight} kg</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}