
import { useState } from 'react'
import './App.css'

import ConsultaForm from './components/ConsultaForm'
import EstadoConsulta from './components/EstadoConsulta'
import BotonFavorito from './components/BotonFavorito'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Consulta from './pages/Consulta'
import Detalle from './pages/Detalle'
import { obtenerPrecios, type Precios } from './services/criptoService'
import { useFavoritosStore } from './store/favoritosStore'


function App() {
  const location = useLocation()
const favoritos = useFavoritosStore((state) => state.favoritos)
const [soloFavoritos, setSoloFavoritos] = useState(false)
const [paginaActual, setPaginaActual] = useState(1)
const elementosPorPagina = 2
  const [precios, setPrecios] = useState<Precios | null>(null)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [consultado, setConsultado] = useState(false)

  async function consultarPrecios() {
    setCargando(true)
    setError('')
    setPrecios(null)
    setConsultado(false)

    try {
      const datos = await obtenerPrecios()
      setPrecios(datos)
    } catch {
      setError('Ocurrió un error. Intentá nuevamente.')
    } finally {
      setCargando(false)
      setConsultado(true)
    }
  }

  const criptomonedas = [
    { id: 'bitcoin', nombre: 'Bitcoin' },
    { id: 'ethereum', nombre: 'Ethereum' },
    { id: 'solana', nombre: 'Solana' },
  ] as const
const resultados = criptomonedas.filter(
  ({ id }) =>
    typeof precios?.[id]?.usd === 'number' &&
    (!soloFavoritos || favoritos.includes(id))
)
const totalPaginas = Math.max(
  1,
  Math.ceil(resultados.length / elementosPorPagina)
)

const paginaVisible = Math.min(paginaActual, totalPaginas)

const inicio = (paginaVisible - 1) * elementosPorPagina

const resultadosPaginados = resultados.slice(
  inicio,
  inicio + elementosPorPagina
)
  return (
    <main>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Consulta de precios de criptomonedas</p>
      </header>

<nav aria-label="Navegación principal">
  <Link to="/">Inicio</Link>
  {' | '}
  <Link to="/consulta">Consultar criptomonedas</Link>
</nav>

<Routes>
  <Route path="/" element={<Inicio />} />
  <Route path="/consulta" element={<Consulta />} />
  <Route path="/detalle/:id" element={<Detalle key={location.pathname} />} />
</Routes>

      
        
   {location.pathname === '/consulta' && (
<>
<ConsultaForm
  onConsultar={consultarPrecios}
  cargando={cargando}
/>


      <section aria-labelledby="titulo-resultados" aria-live="polite">
        <h2 id="titulo-resultados">Resultados</h2>
<button
  type="button"
  aria-pressed={soloFavoritos}
  onClick={() => setSoloFavoritos(!soloFavoritos)}
>
  {soloFavoritos
    ? 'Mostrar todas las criptomonedas'
    : '★ Mostrar solo favoritas'}
</button>
        <EstadoConsulta
  cargando={cargando}
  error={error}
  consultado={consultado}
  cantidadResultados={resultados.length}
/>
        {!cargando && !error && resultados.length > 0 && (
          <ul>
            {resultadosPaginados.map(({ id, nombre }) => (
              <li key={id}>
                <strong>
  <Link to={`/detalle/${id}`}>{nombre}</Link>:
</strong>{' '}
                {precios?.[id]?.usd.toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD',
                })}
                <BotonFavorito id={id} nombre={nombre} />
              </li>
            ))}
          </ul>
        )}
        {!cargando && !error && resultados.length > 0 && (
  <div className="paginacion">
    <button
      type="button"
      disabled={paginaVisible === 1}
      onClick={() => setPaginaActual(paginaVisible - 1)}
    >
      Anterior
    </button>

    <span>
     {`Página ${paginaVisible} de ${totalPaginas}`}
    </span>

    <button
      type="button"
      disabled={paginaVisible === totalPaginas}
      onClick={() => setPaginaActual(paginaVisible + 1)}
    >
      Siguiente
    </button>
  </div>
)}
      </section>
    </>
)}
    </main>
  )
}

export default App
