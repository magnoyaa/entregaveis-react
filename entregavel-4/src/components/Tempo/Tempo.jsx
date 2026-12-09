import { useState, useEffect } from 'react'

function Tempo() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSegundos((segundosAtuais) => segundosAtuais + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return <p className="text-sm text-gray-500">Tempo na página: {segundos} segundos</p>
}

export default Tempo
