import Card from '../../components/Card/Card'
import useRepositorios from '../../hooks/useRepositorios'
import { projetos } from '../../dados'

function Projetos() {
  const { repositorios, carregando, erro } = useRepositorios('magnoyaa')

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-game text-lg text-violet-700 dark:text-yellow-300">Projetos</h1>

      {projetos.map((projeto) => (
        <Card key={projeto.id} titulo={projeto.titulo}>
          {projeto.imagem && (
            <img src={projeto.imagem} alt={`Capa do jogo ${projeto.titulo}`} className="w-full rounded border-2 border-black" />
          )}
          {projeto.periodo && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{projeto.periodo}</p>
          )}
          <p className="text-gray-600 dark:text-gray-300">{projeto.descricao}</p>
          <div className="flex gap-2">
            {projeto.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded bg-yellow-300 text-black border-2 border-black text-xs font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
        </Card>
      ))}

      <h2 className="font-game text-sm leading-relaxed text-violet-700 dark:text-yellow-300">Repositórios no GitHub</h2>

      {carregando && <p className="text-gray-600 dark:text-gray-300">Carregando...</p>}

      {erro && (
        <p className="border-2 border-black bg-red-200 text-red-900 px-4 py-3 rounded">
          Não foi possível carregar os repositórios.
        </p>
      )}

      {!carregando && !erro && (
        <ul className="flex flex-col gap-2">
          {repositorios.map((repo) => (
            <li
              key={repo.id}
              className="bg-white dark:bg-slate-800 border-2 border-black dark:border-violet-400 rounded p-3 flex items-center justify-between"
            >
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-violet-700 dark:text-cyan-300 font-bold hover:underline"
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
