<script setup lang="ts">
import { ref } from "vue";
import { VueFlow, useVueFlow } from "@vue-flow/core";
import DropzoneBackground from "./DropzoneBackground.vue";
import Sidebar from "./Sidebar.vue";
import useDragAndDrop from "../composables/useDnD.js";

import type { Node, Edge } from "@vue-flow/core";
import CustomNode from "./CustomNode.vue";

const { onConnect, addEdges } = useVueFlow();

const { onDragOver, onDrop, onDragLeave, isDragOver } = useDragAndDrop();

const nodes = ref<Node[]>([
  // an input node, specified by using `type: 'input'`
  {
    id: "1",
    type: "input",
    position: { x: 250, y: 5 },
    // all nodes can have a data object containing any data you want to pass to the node
    // a label can property can be used for default nodes
    data: { label: "Node 1" },
  },

  // default node, you can omit `type: 'default'` as it's the fallback type
  {
    id: "2",
    position: { x: 100, y: 100 },
    data: { label: "Node 2" },
  },

  // An output node, specified by using `type: 'output'`
  {
    id: "3",
    type: "special",
    position: { x: 400, y: 200 },
    data: {
      label: "Recomendaciones de Gmail",
      icon: "images/svg/google-gmail.svg",
      bg: "#C6FAFF",
      border: "5px solid #4285F4",
    },
  },

  // this is a custom node
  // we set it by using a custom type name we choose, in this example `special`
  // the name can be freely chosen, there are no restrictions as long as it's a string
  {
    id: "4",
    type: "special", // <-- this is the custom node type name
    position: { x: 600, y: 200 },
    data: {
      label: "Ofrecer inmobilarias",
      icon: "/images/svg/messenger_color.svg",
      bg: "#FFD2DE",
      border: "5px solid #FF6E95",
    },
  },
]);

const edges = ref<Edge[]>([
  // default bezier edge
  // consists of an edge id, source node id and target node id
  {
    id: "e1->2",
    source: "1",
    target: "4",
  },

  // set `animated: true` to create an animated edge path
]);

onConnect(addEdges);
</script>

<template>
  <div class="dnd-flow grid grid-cols-[2300px_1fr] h-[890px] w-full">
    <!-- Área de VueFlow -->
    <div
      class="vueflow-wrapper relative"
      @drop="onDrop"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
    >
      <VueFlow
        :nodes="nodes"
        :edges="edges"
        :min-zoom="1.2"
        :max-zoom="3"
        :zoom-animation-duration="500"
      >
        <DropzoneBackground
          :style="{
            backgroundColor: isDragOver ? '#cce4fc' : 'transparent',
            transition: 'background-color 0.2s ease',
          }"
        />
        <template #node-input="props">
          <CustomNode v-bind="props" />
        </template>

        <template #node-default="props">
          <CustomNode v-bind="props" />
        </template>

        <template #node-special="props">
          <CustomNode v-bind="props" />
        </template>
      </VueFlow>
    </div>
    <Sidebar class="transform -translate-x-80" />
  </div>
</template>
