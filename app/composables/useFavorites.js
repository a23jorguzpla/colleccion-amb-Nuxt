import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '~/stores/favoritesStore'

// Composable que encapsula operacions habituals sobre els favorits
export function useFavorites() {
  const store = useFavoritesStore()
  const { favorites } = storeToRefs(store)

  // Afegeix o treu segons si ja és favorit
  function toggleFavorite(item) {
    if (store.isFavorite(item.idMeal)) {
      store.removeFavorite(item.idMeal)
    } else {
      store.addFavorite({
        idMeal: item.idMeal,
        strMeal: item.strMeal,
        strMealThumb: item.strMealThumb
      })
    }
  }

  return {
    favorites,
    isFavorite: store.isFavorite,
    toggleFavorite
  }
}
