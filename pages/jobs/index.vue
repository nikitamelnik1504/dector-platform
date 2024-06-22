<template>
  <q-page class="flex column q-pb-md q-pt-sm ">
    <q-breadcrumbs class="q-mb-md">
      <q-breadcrumbs-el :label="meta.title" to="/" class="text-white"/>
      <!--  <q-breadcrumbs-el label="Docs" icon="widgets" to="/start/pick-quasar-flavour" />-->
    </q-breadcrumbs>
    <div class="row bg-secondary rounded-borders full-height page-content" style="flex: 1">
    </div>
  </q-page>

</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";
const {meta} = useRoute();
const pageTitle = <string>meta.title;
useTitle(pageTitle);
</script>
