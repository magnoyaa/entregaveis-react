import Card from '../../components/Card/Card'
import Tag from '../../components/Tag/Tag'

function Sobre() {
  return (
    <div className="flex flex-col gap-6">
      <Card titulo="Sobre mim">
        <p className="text-gray-600 dark:text-gray-300">
          Sou estudante de Análise e Desenvolvimento de Sistemas e quero focar na carreira de analista de dados.
        </p>
      </Card>
      <Card titulo="O que eu sei">
        <div className="flex flex-wrap gap-2">
          <Tag>HTML</Tag>
          <Tag>CSS</Tag>
          <Tag>Música</Tag>
          <Tag variant="azul">Aprendendo Python</Tag>
        </div>
      </Card>
      <Card titulo="Do que eu gosto">
        <div className="flex flex-wrap gap-2">
          <Tag>Desenvolver jogos</Tag>
          <Tag>Música</Tag>
          <Tag>A parte criativa</Tag>
        </div>
      </Card>
    </div>
  )
}

export default Sobre
