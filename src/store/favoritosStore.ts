
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type FavoritosState = {
  favoritos: string[]
  toggleFavorito: (id: string) => void
}

export const useFavoritosStore = create<FavoritosState>()(
  persist(
    (set) => ({
      favoritos: [],

      toggleFavorito: (id) =>
        set((state) => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter((favorito) => favorito !== id)
            : [...state.favoritos, id],
        })),
    }),
    {
      name: 'pulso-abierto-favoritos',
    }
  )
)
