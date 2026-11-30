import { describe, it, expect, vi, afterEach } from 'vitest'
import { obtenerPrecios } from './criptoService'

describe('Servicio de criptomonedas', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('Debe obtener los precios correctamente', async () => {
    const datos = {
      bitcoin: { usd: 57000 },
      ethereum: { usd: 1600 },
      solana: { usd: 66 },
    }

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => datos,
    }))

    const resultado = await obtenerPrecios()

    expect(resultado).toEqual(datos)
  })

  it('Debe devolver una respuesta sin datos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({}),
    }))

    const resultado = await obtenerPrecios()

    expect(resultado).toEqual({})
  })

  it('Debe controlar un error HTTP', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    }))

    await expect(obtenerPrecios()).rejects.toThrow(
      'No se pudo consultar la API'
    )
  })
})