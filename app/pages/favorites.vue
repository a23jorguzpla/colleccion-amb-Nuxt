<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({ title: 'Favorits' })

// Llegeix directament l'estat de Pinia
const favoritesStore = useFavoritesStore()
</script>

<template>
  <section>
    <h1>Les meves receptes favorites</h1>

    <div v-if="!favoritesStore.favorites.length" class="state">
      Encara no tens cap favorit.
      <NuxtLink to="/search">Cerca receptes</NuxtLink> i afegeix-ne alguna.
    </div>

    <div v-else class="grid">
      <ItemCard v-for="item in favoritesStore.favorites" :key="item.idMeal" :item="item">
        <template #actions>
          <button class="btn danger" @click="favoritesStore.removeFavorite(item.idMeal)">
            Eliminar
          </button>
        </template>
      </ItemCard>
    </div>
  </section>
</template>
