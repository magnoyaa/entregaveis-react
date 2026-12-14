import { useNavigate } from 'react-router-dom'
import Card from '../../components/Card/Card'
import Button from '../../components/Button/Button'
import Tag from '../../components/Tag/Tag'

function Home() {
  const navigate = useNavigate()

  return (
    <Card>
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:p-3">
        <div className="w-24 h-24 shrink-0 flex items-center justify-center rounded-lg border-4 border-black bg-yellow-300 font-game text-2xl text-black shadow-[4px_4px_0_0_#000]">
          AM
        </div>
        <div className="flex flex-col gap-3 text-center sm:text-left">
          <h1 className="font-game text-xl leading-relaxed text-violet-700 dark:text-yellow-300">
            Antonio Magno
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Sou estudante de Análise e Desenvolvimento de Sistemas e quero seguir carreira como analista de dados.
            Esse é o meu portfólio.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            <Tag>Dados</Tag>
            <Tag>Jogos</Tag>
            <Tag>Música</Tag>
          </div>
          <div className="flex flex-wrap justify-center sm:justify-start gap-3">
            <Button onClick={() => navigate('/projetos')}>Ver projetos</Button>
            <Button variant="secondary" onClick={() => navigate('/sobre')}>Sobre mim</Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default Home
