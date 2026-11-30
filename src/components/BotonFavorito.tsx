
import { useFavoritosStore } from '../store/favoritosStore'

type Props = {
  id: string
  nombre: string
}

export default function BotonFavorito({ id, nombre }: Props) {
  const esFavorito = useFavoritosStore(
    (state) => state.favoritos.includes(id)
  )

  const toggleFavorito = useFavoritosStore(
    (state) => state.toggleFavorito
  )

  return (
    <button
      type="button"
      aria-pressed={esFavorito}
      aria-label={`Favorito: ${nombre}`}
      onClick={() => toggleFavorito(id)}
    >
      {esFavorito ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
    </button>
  )
}
