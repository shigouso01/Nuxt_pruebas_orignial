<script setup lang="ts">
import { Icon } from "#components";
import useDragAndDrop from "../composables/useDnD.js";
const cantidad = ref<number | null>(null);
const { onDragStart } = useDragAndDrop();
</script>

<template>
  <aside class="flex flex-col items-end w-[300px] h-fit">
    <div class="flex flex-col items-end gap-10 rounded-2xl mb-30 mt-10">
      <div
        class="flex flex-row gap-4 items-center rounded-sm bg-white shadow-lg shadow-blue-950/40 text-black text-xl font-medium p-3 w-fit"
      >
        <span>Enviar cada (horas):</span>

        <input
          v-model="cantidad"
          type="number"
          class="border rounded px-3 py-2 w-20"
          min="0"
        />
      </div>
      <UModal
        :close="{
          color: 'neutral',
          variant: 'ghost',
          class: 'rounded-full',
        }"
      >
      <UButton
      class="cursor-pointer px-4 py-3 text-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 active:scale-95 transition-all duration-200"      >
        <img
          src="public/images/svg/save.svg"
          alt="Guardar flujo"
          class="w-7 h-7"
        />
        <span class="flex gap-2 pl-3 pr-3 text-white text-xl"> Guardar </span>
      </UButton>
      <template #header>
       <div class="flex flex-col justify-center items-center w-full p-5 gap-8">
         <img src="public/images/svg/startup.svg" alt="">
       <div class="flex flex-col justify-center items-center gap-2">
         <h2 class="text-3xl font-semibold">¡Guardado exitosamente!</h2>
        <p class="text-lg font-light text-info-300">Se han guardado todos los cambios exitosamente</p>
       </div>

       </div>
        </template>
      </UModal>
    </div>

    <div
      class="nodes flex flex-col gap-5 w-fit bg-white rounded-2xl shadow-lg shadow-black/20 p-5"
    >
      <div
        class=""
        :draggable="true"
        @dragstart="
          onDragStart($event, {
            type: 'input',
            title: 'Messenger',
            icon: '/images/svg/messenger_color.svg',
          })
        "
      >
        <img
          src="public/images/svg/messenger.svg"
          class="rounded-xl hover:bg-purple-200 p-3 w-20 h-20 text-white cursor-pointer"
        />
      </div>

      <div
        class=""
        :draggable="true"
        @dragstart="
          onDragStart($event, {
            type: 'default',
            title: 'Gmail',
            icon: '/images/svg/google-gmail.svg',
          })
        "
      >
        <img
          src="public/images/svg/gmail.svg"
          class="rounded-xl hover:bg-purple-200 p-3 w-20 h-20 text-white cursor-pointer"
        />
      </div>

      <div
        class=""
        :draggable="true"
        @dragstart="
          onDragStart($event, {
            type: 'output',
            title: 'Comment',
            icon: '/images/svg/comment.svg',
          })
        "
      >
        <img
          src="public/images/svg/comment.svg"
          class="rounded-xl hover:bg-purple-200 p-3 w-21 h-21 text-white cursor-pointer"
        />
      </div>
    </div>
  </aside>
</template>
