<template>
  <div   
    class="flex flex-col items-center justify-center w-45 p-5 rounded-lg"
  :style="{ backgroundColor: data.bg, border: data.border ? data.border : 'none' }">
    <div class="bg-white p-3 rounded-full mb-4 flex items-center justify-center">
        <img :src="data.icon" class="w-12 h-12" />
    </div>
    <span class="flex gap-2 pl-3 pr-3 text-black text-md font-medium"> Titulo </span>
    <span class="text-black text-center font-normal text-md tracking-tight line-clamp-1">{{ data.label }}</span>
  </div>
</template>

<script setup>
const props = defineProps(['id', 'data', 'selected']);
</script>
