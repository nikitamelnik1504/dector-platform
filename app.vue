<template>
  <q-layout view="hHh LpR fFf">
    <AppHeader v-if="user"/>
    <AppSidebar v-if="user"/>
    <q-page-container :class="{'q-px-md': user}">
      <NuxtPage/>
    </q-page-container>
    <AppFooter v-if="user"/>
  </q-layout>
</template>

<script setup lang="ts">
useHead({
  bodyAttrs: {
    class: 'body--dark'
  }
});

const user = useState('user');

</script>
<style lang="sass">
@import "@/assets/style/global"
</style>
