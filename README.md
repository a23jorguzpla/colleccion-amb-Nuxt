# El col·leccionista digital (Nuxt 4 + Axios + Composables + Pinia)

API: TheMealDB. Instal·lació:

    npm install
    npm run dev

Estructura:
- app/app.vue: `<NuxtLayout><NuxtPage/></NuxtLayout>`
- app/layouts/default.vue: menú amb NuxtLink + `<slot />`
- app/pages/: index, search, favorites, item/[id]
- app/services/communicationManager.js: peticions Axios
- app/composables/: useSearch, useCategories, useItem, useFavorites
- app/stores/favoritesStore.js: Pinia (+ plugin client amb localStorage)
- app/components/: ItemCard (slot `actions`), SearchBar
