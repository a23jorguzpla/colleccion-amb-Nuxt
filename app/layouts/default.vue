<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

const favoritesStore = useFavoritesStore()
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <NuxtLink to="/" class="brand">El col·leccionista</NuxtLink>
      <nav class="menu" aria-label="Navegació principal">
        <NuxtLink to="/">Inici</NuxtLink>
        <NuxtLink to="/search">Cerca</NuxtLink>
        <NuxtLink to="/favorites">
          Favorits
          <span class="badge" v-if="favoritesStore.favorites.length">
            {{ favoritesStore.favorites.length }}
          </span>
        </NuxtLink>
      </nav>
    </header>

    <main class="content">
      <!-- Aquí apareix el contingut de la pàgina activa -->
      <slot />
    </main>

    <footer class="footer">
      Dades de <a href="https://www.themealdb.com" target="_blank" rel="noopener">TheMealDB</a>
    </footer>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.topbar {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 1rem;
  padding: 1rem 1.5rem; background: var(--green); color: #fff;
}
.brand { font-family: var(--serif); font-size: 1.5rem; color: #fff; text-decoration: none; }
.menu { display: flex; gap: 1.25rem; }
.menu a { color: #d9e6e1; text-decoration: none; padding: .25rem 0; border-bottom: 2px solid transparent; }
.menu a:hover { color: #fff; }
.menu a.router-link-exact-active { color: #fff; border-bottom-color: var(--mustard); }
.badge {
  background: var(--mustard); color: var(--green); border-radius: 999px;
  padding: 0 .5rem; font-size: .8rem; font-weight: 700; margin-left: .25rem;
}
.content { flex: 1; width: 100%; max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }
.footer { text-align: center; padding: 1.5rem; color: var(--muted); font-size: .9rem; }
</style>
