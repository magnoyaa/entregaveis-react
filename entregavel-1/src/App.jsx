import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Card from './components/Card/Card'
import Lista from './components/Lista/Lista'

function App() {
  const frutas = ['Banana', 'Maçã', 'Laranja', 'Uva', 'Manga']

  return (
    <>
      <Header />
      <main className="conteudo">
        <Card
          titulo="Componentes"
          descricao="Componentes são funções que retornam JSX e podem ser usados várias vezes."
        />
        <Card
          titulo="Props"
          descricao="Props são os dados que um componente recebe de quem o usa."
        />
        <Card
          titulo="JSX"
          descricao="JSX deixa escrever HTML dentro do JavaScript."
        />
        <h2>Lista de frutas</h2>
        <Lista itens={frutas} />
      </main>
      <Footer />
    </>
  )
}

export default App
