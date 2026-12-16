<script setup>
// Component reutilitzable: només rep dades per props.
// No coneix l'store ni fa peticions HTTP.
defineProps({
  item: { type: Object, required: true }
})
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/item/${item.idMeal}`" class="link">
      <img :src="item.strMealThumb + '/preview'" :alt="item.strMeal" loading="lazy" />
      <h3>{{ item.strMeal }}</h3>
    </NuxtLink>

    <!-- Slot per afegir botons diferents segons la pàgina -->
    <div class="actions" v-if="$slots.actions">
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped>
.card { background: var(--card); border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; }
.link { text-decoration: none; color: inherit; flex: 1; }
.card img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; }
.card h3 { font-size: 1.05rem; margin: .75rem 1rem; }
.actions { padding: 0 1rem 1rem; }
</style>
