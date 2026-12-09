import { useState } from 'react'
import Contador from './components/Contador/Contador'
import Produto from './components/Produto/Produto'
import Carrinho from './components/Carrinho/Carrinho'
import Checkout from './components/Checkout/Checkout'

const produtos = [
  { id: 1, nome: 'Caderno', preco: 15.9 },
  { id: 2, nome: 'Caneta', preco: 3.5 },
  { id: 3, nome: 'Mochila', preco: 89.9 },
  { id: 4, nome: 'Garrafa', preco: 24.0 },
]

function App() {
  const [carrinho, setCarrinho] = useState([])

  function adicionar(produto) {
    setCarrinho([...carrinho, produto])
  }

  function remover(indice) {
    setCarrinho(carrinho.filter((item, i) => i !== indice))
  }

  function finalizar() {
    setCarrinho([])
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0)

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-gray-800">Loja simples</h1>

        <Contador />

        <div className="bg-white border border-gray-200 rounded-lg shadow p-5 flex flex-col gap-3">
          <h2 className="text-lg font-bold text-gray-800">Produtos</h2>
          {produtos.map((produto) => (
            <Produto key={produto.id} produto={produto} aoAdicionar={adicionar} />
          ))}
        </div>

        <Carrinho itens={carrinho} total={total} aoRemover={remover} />

        <Checkout aoFinalizar={finalizar} />
      </div>
    </div>
  )
}

export default App
