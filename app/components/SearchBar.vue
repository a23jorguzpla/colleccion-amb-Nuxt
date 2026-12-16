<script setup>
// El text de cerca es sincronitza amb v-model i s'emet "search" en enviar
const model = defineModel({ type: String, default: '' })
const emit = defineEmits(['search'])
</script>

<template>
  <form class="bar" role="search" @submit.prevent="emit('search')">
    <input
      v-model="model"
      type="search"
      placeholder="Cerca una recepta (p. ex. chicken)"
      aria-label="Cerca una recepta"
    />
    <button class="btn" type="submit">Cerca</button>
  </form>
</template>

<style scoped>
.bar { display: flex; gap: .5rem; margin-bottom: 1.5rem; }
input { flex: 1; padding: .6rem .8rem; border: 2px solid #c5d3ce; border-radius: 6px; font: inherit; }
</style>
