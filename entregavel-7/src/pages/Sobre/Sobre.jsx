import Card from '../../components/Card/Card'

function Sobre() {
  return (
    <div className="flex flex-col gap-4">
      <Card titulo="Sobre mim">
        <p className="text-gray-600 dark:text-gray-300">
          Quero focar na carreira de analista de dados. Gosto de desenvolver jogos, de fazer música e da parte criativa.
        </p>
      </Card>
      <Card titulo="O que eu sei">
        <p className="text-gray-600 dark:text-gray-300">
          Sei HTML e CSS e estou aprendendo Python. Também sei fazer música.
        </p>
      </Card>
    </div>
  )
}

export default Sobre
