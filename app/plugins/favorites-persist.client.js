import { useFavoritesStore } from '~/stores/favoritesStore'

// El sufix .client fa que només s'executi al navegador,
// on localStorage està disponible.
export default defineNuxtPlugin(() => {
  const store = useFavoritesStore()
  const KEY = 'colleccionista-favorits'

  try {
    const saved = localStorage.getItem(KEY)
    if (saved) store.favorites = JSON.parse(saved)
  } catch (e) {
    console.warn('No s\'han pogut recuperar els favorits', e)
  }

  watch(
    () => store.favorites,
    (value) => localStorage.setItem(KEY, JSON.stringify(value)),
    { deep: true }
  )
})
