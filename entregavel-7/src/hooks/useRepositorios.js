import { useState, useEffect } from 'react'
import { buscarRepositorios } from '../services/api'

function useRepositorios(usuario) {
  const [repositorios, setRepositorios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await buscarRepositorios(usuario)
        setRepositorios(dados)
      } catch {
        setErro(true)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [usuario])

  return { repositorios, carregando, erro }
}

export default useRepositorios
