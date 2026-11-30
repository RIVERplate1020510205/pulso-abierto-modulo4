// @vitest-environment jsdom

import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import BotonFavorito from './BotonFavorito'
import { useFavoritosStore } from '../store/favoritosStore'

describe('Botón de favoritos', () => {
  beforeEach(() => {
    cleanup()
    useFavoritosStore.setState({ favoritos: [] })
  })

  it('Permite agregar y quitar una criptomoneda de favoritos', () => {
    render(<BotonFavorito id="bitcoin" nombre="Bitcoin" />)

    const boton = screen.getByRole('button')

    expect(boton.getAttribute('aria-pressed')).toBe('false')

    fireEvent.click(boton)

    expect(boton.getAttribute('aria-pressed')).toBe('true')
    expect(boton.textContent).toContain('Quitar de favoritos')

    fireEvent.click(boton)

    expect(boton.getAttribute('aria-pressed')).toBe('false')
    expect(boton.textContent).toContain('Agregar a favoritos')
  })
})
