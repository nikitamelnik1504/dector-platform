<template>
  <q-layout view="hHh LpR fFf">
    <AppHeader/>
    <AppSidebar/>
    <q-page-container class="q-px-md">
      <NuxtPage/>
    </q-page-container>
    <AppFooter/>
  </q-layout>
</template>

<script setup lang="ts">
useHead({
  bodyAttrs: {
    class: 'body--dark'
  }
});

useState('job-types', () => [
  {
    name: 'Autoria Whatsapp Taras',
    id: 'autoria-whatsapp-taras',
  }
]);
</script>

<style lang="sass">
@import "@/assets/style/global"
</style>
