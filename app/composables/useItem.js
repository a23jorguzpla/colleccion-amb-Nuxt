import { createCommunicationManager } from '~/services/communicationManager'

// Integra el servei amb useAsyncData() (compatible amb SSR).
// Rep una ref/getter amb l'id perquè es torni a carregar si canvia.
export function useItem(id) {
  const communicationManager = createCommunicationManager()

  const { data, pending, error, refresh } = useAsyncData(
    () => `item-${toValue(id)}`,
    () => communicationManager.getItemById(toValue(id)),
    { watch: [() => toValue(id)] }
  )

  // Llista d'ingredients amb la seva mesura (strIngredient1..20)
  const ingredients = computed(() => {
    const list = []
    if (!data.value) return list
    for (let i = 1; i <= 20; i++) {
      const name = data.value['strIngredient' + i]
      const measure = data.value['strMeasure' + i]
      if (name && name.trim()) {
        list.push({ name: name.trim(), measure: (measure || '').trim() })
      }
    }
    return list
  })

  return { item: data, ingredients, pending, error, refresh }
}
