function CardPokemon({ pokemon }) {
  return (
    <div className="border border-gray-200 rounded-lg shadow p-5 flex flex-col items-center gap-2">
      <img src={pokemon.sprites.front_default} alt={pokemon.name} className="w-32 h-32" />
      <h2 className="text-xl font-bold text-gray-800 capitalize">
        #{pokemon.id} {pokemon.name}
      </h2>
      <div className="flex gap-2">
        {pokemon.types.map((tipo) => (
          <span
            key={tipo.type.name}
            className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold"
          >
            {tipo.type.name}
          </span>
        ))}
      </div>
      <p className="text-gray-600">Altura: {pokemon.height / 10} m</p>
      <p className="text-gray-600">Peso: {pokemon.weight / 10} kg</p>
    </div>
  )
}

export default CardPokemon
