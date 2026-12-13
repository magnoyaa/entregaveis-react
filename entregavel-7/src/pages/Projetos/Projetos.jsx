import Card from '../../components/Card/Card'
import useRepositorios from '../../hooks/useRepositorios'
import { projetos } from '../../dados'

function Projetos() {
  const { repositorios, carregando, erro } = useRepositorios('magnoyaa')

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Projetos</h1>

      {projetos.map((projeto) => (
        <Card key={projeto.id} titulo={projeto.titulo}>
          {projeto.imagem && (
            <img src={projeto.imagem} alt={`Capa do jogo ${projeto.titulo}`} className="w-full rounded" />
          )}
          {projeto.periodo && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{projeto.periodo}</p>
          )}
          <p className="text-gray-600 dark:text-gray-300">{projeto.descricao}</p>
          <div className="flex gap-2">
            {projeto.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        </Card>
      ))}

      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Repositórios no GitHub</h2>

      {carregando && <p className="text-gray-600 dark:text-gray-300">Carregando...</p>}

      {erro && (
        <p className="border-l-4 border-red-400 bg-red-100 text-red-800 px-4 py-3 rounded">
          Não foi possível carregar os repositórios.
        </p>
      )}

      {!carregando && !erro && (
        <ul className="flex flex-col gap-2">
          {repositorios.map((repo) => (
            <li
              key={repo.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-3 flex items-center justify-between"
            >
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {repo.name}
              </a>
              <span className="text-sm text-gray-500 dark:text-gray-400">{repo.language}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Projetos
