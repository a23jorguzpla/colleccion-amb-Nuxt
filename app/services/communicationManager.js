import axios from 'axios'
import { useRuntimeConfig } from '#imports'

export function createCommunicationManager() {

  // Obtenim la configuració de Nuxt
  const config = useRuntimeConfig()

  // Instància d'Axios amb la URL base de l'API
  const api = axios.create({
    baseURL: config.public.apiBase,
    timeout: 10000
  })

  // 1. Obtenir totes les categories
  async function getCategories() {
    const response = await api.get('/categories.php')
    return response.data.categories
  }

  // 2. Cercar receptes pel nom
  async function searchItems(query) {
    const response = await api.get('/search.php', {
      params: { s: query }
    })
    return response.data.meals ?? []
  }

  // 3. Obtenir receptes d'una categoria
  async function getItemsByCategory(category) {
    const response = await api.get('/filter.php', {
      params: { c: category }
    })
    return response.data.meals ?? []
  }

  // 4. Obtenir els detalls d'una recepta (un únic objecte, no un array)
  async function getItemById(id) {
    const response = await api.get('/lookup.php', {
      params: { i: id }
    })
    return response.data.meals?.[0] ?? null
  }

  return {
    getCategories,
    searchItems,
    getItemsByCategory,
    getItemById
  }
}
