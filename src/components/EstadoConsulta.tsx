
type EstadoConsultaProps = {
  cargando: boolean
  error: string
  consultado: boolean
  cantidadResultados: number
}

function EstadoConsulta({
  cargando,
  error,
  consultado,
  cantidadResultados,
}: EstadoConsultaProps) {
  if (cargando) {
    return <p role="status">Consultando precios...</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  if (!consultado) {
    return <p>Presioná el botón para iniciar una consulta.</p>
  }

  if (cantidadResultados === 0) {
    return <p>No se encontraron precios disponibles.</p>
  }

  return null
}

export default EstadoConsulta
