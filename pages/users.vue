<script setup>
const users = ref([])/*variable que se representa como un array vacio,  */
try {
  const res = await fetch('/data/users.json') /* hace una peticion http para leer el users.json, devuelve un response= respuesta */
  const data = await res.json()/*aqui converte la respuesta siempre en OBJETO JSON */
  users.value = data.users /*cuando usas ref tienes que usar value para accederlo, ".users" es la propiedad "users":[] para ser más concretos  */
} catch (error) {
  console.error('Error al cargar los usuarios:', error)
}
</script>

<template>
<div class="container grid gap-5 max-w-screen m-3">
        <div class="justify-items-center text-center">
            <h1 class="text-2xl w-80 rounded-md border-5 border-amber-600"> USUARIOS DISPONIBLES siiii </h1>
        </div>
        <div class=" grid grid-cols-2 md:grid-cols-5 gap-5">
            <Card v-for="user in users" :key="user.id" :firstName="user.firstName" :lastName="user.lastName" :email="user.email" :image="user.image" :phone="user.phone"/> <!--pasar los props o properties-->
        </div>
                 <!--pre>{{ users }}</pre para mostrar el json explicito en la web-->
</div>    
</template>