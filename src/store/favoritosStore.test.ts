// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest'
import { useFavoritosStore } from './favoritosStore'

describe('Sistema de favoritos', () => {
  beforeEach(() => {
    useFavoritosStore.setState({ favoritos: [] })
  })

  it('Debe iniciar sin favoritos', () => {
    expect(useFavoritosStore.getState().favoritos).toEqual([])
  })

  it('Debe agregar una criptomoneda a favoritos', () => {
    useFavoritosStore.getState().toggleFavorito('bitcoin')

    expect(useFavoritosStore.getState().favoritos).toContain('bitcoin')
  })

  it('Debe eliminar una criptomoneda de favoritos', () => {
    useFavoritosStore.getState().toggleFavorito('bitcoin')
    useFavoritosStore.getState().toggleFavorito('bitcoin')

    expect(useFavoritosStore.getState().favoritos).not.toContain('bitcoin')
  })
})
