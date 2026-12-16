import { createCommunicationManager } from '~/services/communicationManager'

// Càrrega de categories compatible amb SSR
export function useCategories() {
  const communicationManager = createCommunicationManager()

  const { data, pending, error, refresh } = useAsyncData(
    'categories',
    () => communicationManager.getCategories()
  )

  const categories = computed(() => data.value ?? [])
  return { categories, pending, error, refresh }
}
