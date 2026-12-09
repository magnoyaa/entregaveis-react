import { useNavigate } from 'react-router-dom'
import Card from '../../components/Card/Card'
import Button from '../../components/Button/Button'

function Home() {
  const navigate = useNavigate()

  return (
    <Card titulo="Olá, eu sou o Antonio Magno">
      <p className="text-gray-600 dark:text-gray-300">
        Sou estudante de Análise e Desenvolvimento de Sistemas e quero seguir carreira como analista de dados.
        Esse é o meu portfólio.
      </p>
      <div>
        <Button onClick={() => navigate('/projetos')}>Ver projetos</Button>
      </div>
    </Card>
  )
}

export default Home
