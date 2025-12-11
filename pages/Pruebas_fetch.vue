<script setup lang="ts">
const { Cargapokemons, pokemonList, loading } =
  usepokemons(); /*el verdadero uso del fetch */
/*si vas a usar import cuando está en la carpeta plugins, archivos como lib, services, api-client, 
o COMPONENTES tipo vue en la carpeta components,  */
</script>

<template>
  <div>
    <h1>Esta es una prueba de fetch para pokemons</h1>
    <button
      @click="Cargapokemons()"
      class="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 active:scale-95 transition-all duration-200"
    >
      Cargar Pokémon
    </button>
  </div>
  <div v-if="loading">Cargando...</div>
  <div v-else>
    <body>
      <div v-for="Pokemon in pokemonList" :key="Pokemon.name">
        {{ Pokemon.name }}
      </div>
    </body>
  </div>
</template>
