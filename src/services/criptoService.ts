
export type Precios = {
  bitcoin?: { usd: number }
  ethereum?: { usd: number }
  solana?: { usd: number }
}

export async function obtenerPrecios(): Promise<Precios> {
  const respuesta = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd'
  )

  if (!respuesta.ok) {
    throw new Error('No se pudo consultar la API')
  }

  const datos: Precios = await respuesta.json()

  return datos
}
