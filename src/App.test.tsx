
 // @vitest-environment jsdom

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { obtenerPrecios } from './services/criptoService'
import { useFavoritosStore } from './store/favoritosStore'

vi.mock('./services/criptoService', () => ({
  obtenerPrecios: vi.fn(),
}))

const servicio = vi.mocked(obtenerPrecios)

function iniciarApp() {
  render(
    <MemoryRouter initialEntries={['/consulta']}>
      <App />
    </MemoryRouter>
  )
}

describe('Interfaz de consulta de criptomonedas', () => {
  beforeEach(() => {
    servicio.mockReset()
    useFavoritosStore.setState({ favoritos: [] })
  })

  afterEach(() => {
    cleanup()
  })

  it('Debe mostrar los resultados de una consulta exitosa', async () => {
    servicio.mockResolvedValue({
      bitcoin: { usd: 50000 },
      ethereum: { usd: 2000 },
    })

    iniciarApp()

    fireEvent.click(
      screen.getByRole('button', { name: /consultar precios/i })
    )

    expect(
      await screen.findByRole('link', { name: 'Bitcoin' })
    ).toBeTruthy()

    expect(
      screen.getByRole('link', { name: 'Ethereum' })
    ).toBeTruthy()
  })

  it('Debe controlar una consulta sin datos', async () => {
    servicio.mockResolvedValue({})

    iniciarApp()

    fireEvent.click(
      screen.getByRole('button', { name: /consultar precios/i })
    )

    expect(
      await screen.findByText(/no hay|sin resultados|no se encontraron/i)
    ).toBeTruthy()
  })

  it('Debe mostrar un error y permitir una nueva consulta', async () => {
    servicio
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce({
        bitcoin: { usd: 50000 },
      })

    iniciarApp()

    fireEvent.click(
      screen.getByRole('button', { name: /consultar precios/i })
    )

    expect(
      await screen.findByText(/ocurrió un error/i)
    ).toBeTruthy()

    fireEvent.click(
      screen.getByRole('button', { name: /consultar precios|reintentar/i })
    )

    expect(
      await screen.findByRole('link', { name: 'Bitcoin' })
    ).toBeTruthy()

    expect(servicio).toHaveBeenCalledTimes(2)
  })
})
