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
    <q-drawer show-if-above v-model="leftDrawerOpen" width="330" side="left" class="q-px-md bg-primary">
      <div class="drawer-menu q-pa-md full-height full-width rounded-borders">

      </div>
    </q-drawer>
    <q-page-container class="q-px-md">
      <NuxtPage/>
    </q-page-container>
    <q-footer>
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
