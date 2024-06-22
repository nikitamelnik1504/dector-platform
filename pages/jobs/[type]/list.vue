<template>
  <div class="row page">
    <h1 class="no-margin"></h1>
  </div>
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";
useTitle(useRoute().meta.title);
</script>
