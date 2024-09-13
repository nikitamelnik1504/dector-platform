<template>
  <div v-show="$route.name === 'job-type'" class="full-width flex items-center justify-center">
    <h5 class="q-ma-none text-bold">Please select action type</h5>
  </div>
  <NuxtPage/>
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";

const $route = useRoute();
useTitle($route.meta.title);
</script>
