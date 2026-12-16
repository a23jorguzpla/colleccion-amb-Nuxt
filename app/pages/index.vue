<script setup>
useHead({ title: 'Inici' })

const { categories, pending, error, refresh } = useCategories()
</script>

<template>
  <section>
    <h1>Explora receptes de tot el món</h1>
    <p class="lead">Tria una categoria, cerca per nom i guarda les teves receptes preferides.</p>

    <div v-if="pending" class="state">Carregant categories…</div>

    <div v-else-if="error" class="state error">
      No s'han pogut carregar les categories.
      <button class="btn secondary" @click="refresh()">Tornar-ho a provar</button>
    </div>

    <div v-else class="grid">
      <NuxtLink
        v-for="cat in categories"
        :key="cat.idCategory"
        :to="{ path: '/search', query: { category: cat.strCategory } }"
        class="cat"
      >
        <img :src="cat.strCategoryThumb" :alt="cat.strCategory" loading="lazy" />
        <span>{{ cat.strCategory }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.cat {
  background: var(--card); border-radius: 10px; text-decoration: none; text-align: center;
  padding: 1rem; border: 2px solid transparent; transition: border-color .15s;
}
.cat:hover { border-color: var(--mustard); }
.cat img { width: 100%; max-width: 160px; }
.cat span { display: block; font-family: var(--serif); font-size: 1.15rem; margin-top: .25rem; }
</style>
