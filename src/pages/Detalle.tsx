import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerPrecios } from '../services/criptoService'
import BotonFavorito from '../components/BotonFavorito'

const criptomonedas = [
  { id: 'bitcoin', nombre: 'Bitcoin' },
  { id: 'ethereum', nombre: 'Ethereum' },
  { id: 'solana', nombre: 'Solana' },
] as const

function Detalle() {
  const { id } = useParams()
  const moneda = criptomonedas.find((item) => item.id === id)

  const [precio, setPrecio] = useState<number | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!moneda) return

    let activo = true

    obtenerPrecios()
      .then((datos) => {
        if (!activo) return
        const valor = datos[moneda.id]?.usd
        setPrecio(typeof valor === 'number' ? valor : null)
      })
      .catch(() => {
        if (activo) {
          setError('No se pudo consultar el precio.')
        }
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [moneda])

  if (!moneda) {
    return (
      <section>
        <h2>Criptomoneda no encontrada</h2>
        <Link to="/consulta">Volver al listado</Link>
      </section>
    )
  }

  return (
    <section>
      <h2>Detalle de {moneda.nombre}</h2>

      {cargando && <p>Cargando precio...</p>}
      {error && <p role="alert">{error}</p>}

      {!cargando && !error && (
        <p>
          Precio actual: {precio !== null
            ? precio.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
              })
            : 'No disponible'}
        </p>
      )}

      <BotonFavorito
        id={moneda.id}
        nombre={moneda.nombre}
      />

      <p>
        <Link to="/consulta">Volver al listado</Link>
      </p>
    </section>
  )
}

export default Detalle