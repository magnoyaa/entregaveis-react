import { useState, useEffect } from 'react'
import FormBusca from './components/FormBusca/FormBusca'
import CardPokemon from './components/CardPokemon/CardPokemon'

function App() {
  const [status, setStatus] = useState('loading')
  const [pokemon, setPokemon] = useState(null)

  async function buscar(nome) {
    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome.trim().toLowerCase()}`
      )
      if (resposta.status === 404) {
        setStatus('vazio')
        return
      }
      if (!resposta.ok) {
        throw new Error('Erro na resposta da API')
      }
      const dados = await resposta.json()
      setPokemon(dados)
      setStatus('sucesso')
    } catch {
      setStatus('erro')
    }
  }

  useEffect(() => {
    buscar('pikachu')
  }, [])

  function aoBuscar(nome) {
    setStatus('loading')
    buscar(nome)
  }

  function limpar() {
    setPokemon(null)
    setStatus('inicio')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Buscador de Pokémon</h1>
        <FormBusca aoBuscar={aoBuscar} />

        {status === 'loading' && (
          <div className="flex items-center justify-center gap-3 py-6">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600">Carregando...</p>
          </div>
        )}

        {status === 'erro' && (
          <p className="border-l-4 border-red-400 bg-red-100 text-red-800 px-4 py-3 rounded">
            Não foi possível conectar com a API. Tente de novo.
          </p>
        )}

        {status === 'vazio' && (
          <div className="flex flex-col items-center gap-3 py-6">
            <p className="text-gray-700">Esse Pokémon não foi encontrado.</p>
            <button
              onClick={limpar}
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium"
            >
              Limpar
            </button>
          </div>
        )}

        {status === 'inicio' && (
          <p className="text-gray-500 text-center py-6">Digite o nome de um Pokémon pra buscar.</p>
        )}

        {status === 'sucesso' && <CardPokemon pokemon={pokemon} />}
      </div>
    </div>
  )
}

export default App
