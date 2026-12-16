import { ref } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'

// Composable: encapsula l'estat reactiu i la lògica de cerca.
// Utilitza el CommunicationManager per fer les peticions HTTP.
export function useSearch() {
  const communicationManager = createCommunicationManager()

  const query = ref('')
  const results = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searched = ref(false) // per distingir "encara no he cercat" de "sense resultats"

  async function run(fetcher) {
    loading.value = true
    error.value = null
    try {
      results.value = await fetcher()
    } catch (e) {
      results.value = []
      error.value = 'No s\'ha pogut connectar amb l\'API. Torna-ho a provar.'
    } finally {
      loading.value = false
      searched.value = true
    }
  }

  async function search() {
    const text = query.value.trim()
    if (!text) return
    await run(() => communicationManager.searchItems(text))
  }

  async function searchByCategory(category) {
    await run(() => communicationManager.getItemsByCategory(category))
  }

  return { query, results, loading, error, searched, search, searchByCategory }
}
