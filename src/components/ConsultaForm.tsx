import { useState } from 'react'
import type { FormEvent } from 'react'
import { consultaSchema } from '../schemas/consultaSchema'

type ConsultaFormProps = {
  onConsultar: () => void
  cargando: boolean
}

function ConsultaForm({
  onConsultar,
  cargando,
}: ConsultaFormProps) {
  const [moneda, setMoneda] = useState('usd')
  const [errorValidacion, setErrorValidacion] = useState('')

  function manejarConsulta(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (cargando) return

    const validacion = consultaSchema.safeParse({
      moneda,
    })

    if (!validacion.success) {
      setErrorValidacion('Seleccioná una moneda válida.')
      return
    }

    setErrorValidacion('')
    onConsultar()
  }

  return (
    <section aria-labelledby="titulo-consulta">
      <h2 id="titulo-consulta">
        Consultar criptomonedas
      </h2>

      <p>
        Consultá los precios actuales de Bitcoin,
        Ethereum y Solana en dólares estadounidenses.
      </p>

      <form onSubmit={manejarConsulta}>
        <label htmlFor="moneda">Moneda: </label>

        <select
          id="moneda"
          value={moneda}
          disabled={cargando}
          onChange={(event) => {
            setMoneda(event.target.value)
            setErrorValidacion('')
          }}
        >
          <option value="">Seleccionar moneda</option>
          <option value="usd">Dólar estadounidense (USD)</option>
        </select>

        {errorValidacion && (
          <p role="alert">{errorValidacion}</p>
        )}

        <p>
          <button type="submit" disabled={cargando}>
            {cargando ? 'Consultando...' : 'Consultar precios'}
          </button>
        </p>
      </form>
    </section>
  )
}

export default ConsultaForm