<script setup lang="ts">
/*definePageMeta({
  auth: false,
})*/

const items = [
  { id: 2, title: "Diagrama de flujo 1"},
  { id: 3, title: "Diagrama de flujo 2" },
  { id: 4, title: "Diagrama de flujo 3"},
  { id: 1, title: "Diagrama de flujo 4"},
  
];
const colors = [
  "bg-red-200",
  "bg-blue-200",
  "bg-green-200",
  "bg-yellow-200",
  "bg-purple-200"
];
/*const navigateTocanva= async (id: string) => {
    
  //await navigateTo(`/${id}/generalModule`);
};*/
//:items="filteredItems"
</script>
<template>
  <section
    class="flex justify-center items-center flex-col gap-3 h-[950px] w-full lg:py-24"
  >
    <div class="">
      <h1 class="text-4xl font-semibold xl:text-6xl">
        Diagramas de flujos creados
      </h1>
    </div>
    <div
      class="h-full max-w-full pl-30 pr-30 rounded-lg flex justify-center items-center"
    >
      <UCarousel
        v-slot="{ item, index }"
        :items="items"
        loop
        dots
        arrows
        :ui="{
          item: 'min-w-auto max-w-auto basis-1/3 shrink-0',
          dots: 'flex gap-4 justify-center',
          dot: 'w-6 h-6 bg-gray-400 rounded-full transition',
          prev: 'border border-2 bg-white text-black w-20 h-20 rounded-full flex justify-center items-center hover:border-amber-500 hover:text-white hover:bg-amber-500 transition-colors duration-300',
          next: 'border border-2 bg-white text-black w-20 h-20 rounded-full flex justify-center items-center hover:border-amber-500 hover:text-white hover:bg-amber-500 transition-colors duration-300',
        }"
      >
        <UCard 
        class="pl-10 pr-10 w-full rounded-none border-none shadow-white overflow-hidden"
        :ui="{
    root: 'bg-transparent border-white border-10 shadow-transparent p-0',
    header: 'p-0', 
    footer: 'p-0'
  }">
          
        <template #header>
            <div class="flex flex-row gap-3 justify-center items-center">
              <div
            :class="`${colors[index % colors.length]} w-full h-80 border-4 border-transparent rounded-xl hover:border-4 hover:border-blue-700 flex justify-center items-center cursor-pointer`"
            >
              <img
                src="public/images/imagen_diagrama.png"
                alt="Imagen"
                class="w-96 object-cover transform translate-x-5"
              />
              <div class="mb-50 p-1 rounded-xl transform translate-x-8 hover:border-2 bg-white hover:bg-blue-200 hover:border-blue-200 flex justify-end items-end">
                <UIcon
                  name="lucide:trash-2"
                  class="text-red-500 cursor-pointer w-10 h-10"
                  />
              </div>
            </div>
           
            </div>
          </template>

          <div class="flex justify-between">
            <h3 class="text-2xl font-semibold">
              {{ item.title || "Título del diagrama de flujo" }}
            </h3>
            <div class="hover:bg-blue-300 light:border-green-500 hover:border-blue-300 border-2 flex justify-center items-center p-2 rounded-[8px]">
              <UIcon
              name="lucide:edit-3"
              class=" text-primary hover:bg-white cursor-pointer w-7 h-7 ml-2 mr-2"
            />
            </div>
          </div>

           <template #footer>
            <div class="flex justify-center w-full">
              <UButton
                label="Ver Diagrama"
                size="lg"
                class="mb-2 rounded-[8px] px-4 w-full justify-center text-xl"
                @click="() => navigateToGeneral(item._id)"
              />
            </div>
          </template>

        </UCard>
          
      </UCarousel>
    </div>
  </section>
</template>

<style></style>
