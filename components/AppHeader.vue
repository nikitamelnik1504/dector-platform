<template>
  <q-header>
    <q-toolbar>
      <q-btn dense flat round icon="menu" @click="toggleLeftDrawer"/>
      <q-toolbar-title>
        <!--          <q-avatar></q-avatar>-->
        <router-link :to="{ name: 'home' }" class="text-white" style="text-decoration: none">
          Dector Platform
        </router-link>
      </q-toolbar-title>
    </q-toolbar>
  </q-header>
</template>

<script setup lang="ts">
const leftDrawerOpen = () => useState('sidebar')

const toggleLeftDrawer = () => {
  leftDrawerOpen().value = !leftDrawerOpen().value
}

</script>