const URL_BASE = 'https://api.github.com'

export async function buscarRepositorios(usuario) {
  const resposta = await fetch(`${URL_BASE}/users/${usuario}/repos`)
  if (!resposta.ok) {
    throw new Error('Erro ao buscar os repositórios')
  }
  return await resposta.json()
}
