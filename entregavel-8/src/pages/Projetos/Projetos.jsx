import Card from '../../components/Card/Card'
import Tag from '../../components/Tag/Tag'
import useRepositorios from '../../hooks/useRepositorios'
import { projetos } from '../../dados'

function Projetos() {
  const { repositorios, carregando, erro } = useRepositorios('magnoyaa')

  return (
    <div className="flex flex-col gap-6">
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
          <div className="flex flex-wrap gap-2">
            {projeto.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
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
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {repositorios.map((repo) => (
            <li
              key={repo.id}
              className="bg-white dark:bg-slate-800 border-2 border-black dark:border-violet-400 rounded p-3 flex items-center justify-between gap-2 transition-transform hover:-translate-y-1"
            >
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-violet-700 dark:text-cyan-300 font-bold hover:underline break-all"
              >
                {repo.name}
              </a>
              {repo.language && <Tag variant="azul">{repo.language}</Tag>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Projetos
