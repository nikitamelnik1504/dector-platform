<template>
  <q-page class="flex column q-pb-md q-pt-sm">
    <Breadcrumbs class="q-mb-md"/>
    <div class="row bg-secondary rounded-borders full-height page-content" style="flex: 1">
      <NuxtPage/>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";

const $route = useRoute();
useTitle($route.meta.title);
</script>
