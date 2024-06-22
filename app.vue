<template>
  <q-layout view="hHh LpR fFf">
    <q-header>
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer"/>
        <q-toolbar-title>
          <!--          <q-avatar></q-avatar>-->
          Dector Platform
        </q-toolbar-title>
      </q-toolbar>
    </q-header>
    <q-drawer show-if-above v-model="leftDrawerOpen" :width="330" side="left" class="q-pt-sm q-px-md bg-primary q-pb-md">
      <div class="drawer-menu q-pa-md full-height full-width rounded-borders">
      </div>
    </q-drawer>
    <q-page-container class="q-px-md">
      <NuxtPage/>
    </q-page-container>
    <q-footer class="row justify-between q-mx-md text-bold" style="height: 50px">
      <div class="footer-block flex items-center justify-center rounded-borders" style="width: 298px;">
        <p class="q-ma-none">Copyright @2024 SCFW, Nikita Melnyk</p>
      </div>
      <div class="footer-block flex column items-center justify-center rounded-borders" style="width: 298px;">
        <p class="q-ma-none">Dector Platform: 0.1.0</p>
        <p class="q-ma-none">Dector: 2.3.1-alpha</p></div>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import {ref} from 'vue'

useHead({
  bodyAttrs: {
    class: 'body--dark'
  }
});

const leftDrawerOpen = ref(false)

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style lang="sass">
@import "@/assets/style/global"
</style>
