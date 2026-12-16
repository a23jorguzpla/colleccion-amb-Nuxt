# El col·leccionista digital
 
Aplicació web feta amb **Nuxt 4** que consulta una API externa de receptes, permet cercar-les, explorar-les per categories, veure'n el detall i guardar-ne una col·lecció personal de favorits.
 
**AEA3 · Nuxt, Axios, Composables i Pinia**
 
## Tecnologies
 
- Nuxt 4 i Vue 3 (Composition API, `<script setup>`)
- Axios (peticions HTTP)
- Pinia amb `@pinia/nuxt` (estat global dels favorits)
- JavaScript
 
## API utilitzada
 
[TheMealDB](https://www.themealdb.com/api.php), una API pública i gratuïta de receptes. No cal cap clau privada (s'utilitza la clau de proves `1`).
 
| Funcionalitat | Endpoint |
|---|---|
| Llistar categories | `/categories.php` |
| Cercar per nom | `/search.php?s=` |
| Receptes d'una categoria | `/filter.php?c=` |
| Detall d'una recepta | `/lookup.php?i=` |
 
La URL base es configura a `nuxt.config.ts` mitjançant `runtimeConfig.public.apiBase`.
 
## Posada en marxa
 
```bash
npm install
npm run dev
```
 
L'aplicació s'obre a `http://localhost:3000`.
 
Per generar la versió de producció:
 
```bash
npm run build
npm run preview
```
 
## Funcionalitats
 
- **Inici:** llistat de categories amb imatge. Cada categoria porta a la cerca filtrada.
- **Cerca:** cerca per nom i filtre per categoria, amb indicadors de càrrega, error de comunicació i absència de resultats.
- **Detall (`/item/:id`):** imatge, nom, categoria, zona, ingredients, instruccions i enllaç al vídeo. Gestiona l'error i les receptes inexistents. El títol de la pàgina és dinàmic.
- **Favorits:** afegir i treure receptes des de la cerca i el detall, i eliminar-les des de la pàgina de favorits. Es mantenen en navegar entre pàgines i, com a ampliació, es conserven en recarregar gràcies a `localStorage`.
 
## Estructura del projecte
 
```
app/
├── app.vue                         # <NuxtLayout> + <NuxtPage>
├── layouts/default.vue             # Menú amb NuxtLink i <slot />
├── pages/
│   ├── index.vue                   # /
│   ├── search.vue                  # /search
│   ├── favorites.vue               # /favorites
│   └── item/[id].vue               # /item/:id (ruta dinàmica)
├── components/
│   ├── ItemCard.vue                # Targeta reutilitzable amb slot "actions"
│   └── SearchBar.vue               # Barra de cerca (v-model + emit "search")
├── services/
│   └── communicationManager.js     # Peticions HTTP amb Axios
├── composables/
│   ├── useSearch.js                # Estat i lògica de la cerca
│   ├── useCategories.js            # Càrrega de categories (useAsyncData)
│   ├── useItem.js                  # Càrrega del detall (useAsyncData)
│   └── useFavorites.js             # Operacions sobre favorits
├── stores/favoritesStore.js        # Store de Pinia
├── plugins/favorites-persist.client.js  # Persistència amb localStorage (només client)
└── assets/css/main.css             # Estils globals
nuxt.config.ts
```
 
## Responsabilitats de cada capa
 
La separació entre presentació, lògica i comunicació és la base del projecte.
 
### CommunicationManager (`app/services/communicationManager.js`)
 
- Centralitza **totes** les peticions HTTP amb una instància d'Axios creada amb `axios.create()` (URL base des de `runtimeConfig`, `timeout` de 10 s).
- Coneix els endpoints de l'API i exposa quatre funcions: `getCategories()`, `searchItems(query)`, `getItemsByCategory(category)` i `getItemById(id)`.
- Retorna només dades (arrays, un objecte o `null`), mai estat reactiu, i no depèn de cap component.
- Normalitza les respostes de l'API: si no hi ha resultats retorna `[]` o `null` en lloc de `null` dins d'un camp.
 
### Composables (`app/composables/`)
 
- Organitzen la lògica d'aplicació amb la reactivitat de Vue (`ref`, `computed`, `watch`) i criden el CommunicationManager.
- `useSearch()`: gestiona `query`, `results`, `loading`, `error`, `searched` i les funcions `search()` i `searchByCategory()`.
- `useCategories()`: carrega les categories amb `useAsyncData()`.
- `useItem(id)`: carrega el detall d'una recepta amb `useAsyncData()` i calcula la llista d'ingredients.
- `useFavorites()`: encapsula l'operació d'afegir o treure un favorit (`toggleFavorite`).
- Nuxt els importa automàticament, no cal fer `import` a les pàgines.
 
### Pinia (`app/stores/favoritesStore.js`)
 
- Guarda l'estat global dels favorits, compartit entre Search, Detall, Favorits i el menú (que en mostra el comptador).
- Ofereix `isFavorite(id)`, `addFavorite(item)` (evita duplicats), `removeFavorite(id)` i l'array `favorites`.
- No fa peticions HTTP: només gestiona dades.
- Un plugin només de client (`favorites-persist.client.js`) els desa a `localStorage` perquè sobrevisquin a una recàrrega.
 
### Components i pàgines
 
- `ItemCard.vue` rep l'element per **props** i ofereix el **slot** `actions`. No coneix l'store ni l'API.
- `SearchBar.vue` sincronitza el text amb `v-model` i emet l'esdeveniment `search`.
- Les pàgines munten la interfície amb els composables i els components.
 
## On i per què s'utilitza `useAsyncData()`
 
S'utilitza en dos composables:
 
- **`useItem()` (pàgina de detall `/item/:id`).** És el cas principal. Quan s'obre directament la URL d'una recepta, Nuxt executa la petició **al servidor** i genera l'HTML ja amb les dades. El resultat es transfereix al navegador durant la hidratació, de manera que **no es repeteix la petició** inicial. Això millora la disponibilitat del contingut, la indexació i el rendiment percebut. A més, proporciona `data`, `pending`, `error` i `refresh`, i amb l'opció `watch` es torna a carregar si canvia l'identificador de la ruta. El títol dinàmic (`useHead`/`useSeoMeta`) depèn d'aquestes dades.
- **`useCategories()` (pàgina d'inici i filtre de la cerca).** Les categories són contingut inicial que sempre cal mostrar, així que es carreguen durant el renderitzat al servidor amb la mateixa estratègia.
 
La pàgina de **cerca** no utilitza `useAsyncData()` a propòsit: la petició s'executa quan l'usuari prem el botó (acció al navegador), no en carregar la pàgina. Per això aquí `useSearch()` gestiona l'estat manualment amb `ref`.
 
El CommunicationManager (amb Axios) es fa servir dins de `useAsyncData()`, sense necessitat de substituir-lo per `fetch`.
 
## Fases de l'activitat
 
1. Nuxt: estructura, rutes automàtiques, layout i `useHead()`.
2. Axios i CommunicationManager, amb `runtimeConfig`.
3. Composables per separar la lògica dels components.
4. Favorits amb Pinia i components reutilitzables.
5. Rutes dinàmiques i càrrega de dades amb `useAsyncData()`.
 
## Autor
 
Jorge · a23jorguzpla
 
