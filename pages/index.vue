<template>
  <q-page class="flex column q-pb-md q-pt-sm">
    <Breadcrumbs class="q-mb-md"/>
    <div class="row bg-secondary rounded-borders full-height page-content" style="flex: 1">
      <div v-show="$route.name === 'home'" class="full-width flex items-center justify-center">
        <h5 class="q-ma-none text-bold">Please select a job type to see actions</h5>
      </div>
      <NuxtPage/>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";

const $route = useRoute();
useTitle($route.meta.title);
</script>
