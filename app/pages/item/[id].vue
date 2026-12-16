<script setup>
const route = useRoute()
const id = computed(() => route.params.id)

const { item, ingredients, pending, error, refresh } = useItem(id)
const { isFavorite, toggleFavorite } = useFavorites()

// Títol i metadades dinàmiques
useHead({
  title: () => item.value ? item.value.strMeal : 'Recepta'
})
useSeoMeta({
  description: () => item.value ? `Recepta de ${item.value.strMeal} (${item.value.strCategory}, ${item.value.strArea})` : 'Detall de recepta',
  ogImage: () => item.value?.strMealThumb
})
</script>

<template>
  <section>
    <p><NuxtLink to="/search">← Tornar a la cerca</NuxtLink></p>

    <div v-if="pending" class="state">Carregant recepta…</div>

    <div v-else-if="error" class="state error">
      No s'ha pogut carregar la recepta.
      <button class="btn secondary" @click="refresh()">Tornar-ho a provar</button>
    </div>

    <div v-else-if="!item" class="state">
      La recepta amb identificador <strong>{{ id }}</strong> no existeix.
    </div>

    <article v-else class="detail">
      <img :src="item.strMealThumb" :alt="item.strMeal" class="photo" />

      <div class="info">
        <h1>{{ item.strMeal }}</h1>
        <p class="meta">
          <span>{{ item.strCategory }}</span>
          <span>{{ item.strArea }}</span>
        </p>

        <button
          class="btn"
          :class="{ secondary: isFavorite(item.idMeal) }"
          @click="toggleFavorite(item)"
        >
          {{ isFavorite(item.idMeal) ? 'Treure de favorits' : 'Afegir a favorits' }}
        </button>

        <h2>Ingredients</h2>
        <ul class="ingredients">
          <li v-for="ing in ingredients" :key="ing.name">
            <strong>{{ ing.measure }}</strong> {{ ing.name }}
          </li>
        </ul>
      </div>

      <div class="instructions">
        <h2>Instruccions</h2>
        <p>{{ item.strInstructions }}</p>
        <p v-if="item.strYoutube">
          <a :href="item.strYoutube" target="_blank" rel="noopener">Veure el vídeo a YouTube</a>
        </p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.detail { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start; }
.photo { width: 100%; border-radius: 10px; }
.instructions { grid-column: 1 / -1; background: var(--card); padding: 1.5rem; border-radius: 10px; }
.instructions p { white-space: pre-line; max-width: 75ch; }
.meta { display: flex; gap: .5rem; margin: 0 0 1rem; }
.meta span { background: #dfe9e5; padding: .1rem .6rem; border-radius: 999px; font-size: .9rem; }
.ingredients { padding-left: 1.2rem; }
@media (max-width: 720px) { .detail { grid-template-columns: 1fr; } }
</style>
