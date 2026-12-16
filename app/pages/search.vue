<script setup>
useHead({ title: 'Cerca' })

const route = useRoute()
const { query, results, loading, error, searched, search, searchByCategory } = useSearch()
const { categories } = useCategories()
const { isFavorite, toggleFavorite } = useFavorites()

const activeCategory = computed(() => route.query.category || '')

// Si arribem amb ?category=..., carreguem aquesta categoria
watch(
  activeCategory,
  (cat) => { if (cat) searchByCategory(cat) },
  { immediate: true }
)

function onSearch() {
  // Cercar per text desactiva el filtre de categoria
  if (activeCategory.value) navigateTo('/search')
  search()
}
</script>

<template>
  <section>
    <h1>Cerca receptes</h1>
    <SearchBar v-model="query" @search="onSearch" />

    <div class="chips" v-if="categories.length">
      <NuxtLink
        v-for="cat in categories"
        :key="cat.idCategory"
        :to="{ path: '/search', query: { category: cat.strCategory } }"
        class="chip"
        :class="{ active: cat.strCategory === activeCategory }"
      >
        {{ cat.strCategory }}
      </NuxtLink>
    </div>

    <p v-if="activeCategory" class="lead">Categoria: <strong>{{ activeCategory }}</strong></p>

    <div v-if="loading" class="state">Carregant…</div>
    <div v-else-if="error" class="state error">{{ error }}</div>
    <div v-else-if="searched && !results.length" class="state">
      No s'ha trobat cap recepta. Prova amb una altra cerca.
    </div>
    <div v-else-if="!searched" class="state">
      Escriu un nom o tria una categoria per començar.
    </div>

    <div v-else class="grid">
      <ItemCard v-for="item in results" :key="item.idMeal" :item="item">
        <template #actions>
          <button
            class="btn"
            :class="{ secondary: isFavorite(item.idMeal) }"
            @click="toggleFavorite(item)"
          >
            {{ isFavorite(item.idMeal) ? 'Treure de favorits' : 'Afegir a favorits' }}
          </button>
        </template>
      </ItemCard>
    </div>
  </section>
</template>

<style scoped>
.chips { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 1rem; }
.chip {
  padding: .25rem .75rem; border-radius: 999px; background: #dfe9e5;
  text-decoration: none; font-size: .9rem;
}
.chip:hover { background: #cddcd6; }
.chip.active { background: var(--green); color: #fff; }
</style>
