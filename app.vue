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

const userId = useState('dector-user', () => 'edf58461-ed13-480b-ad9e-8a0e03278cb8');
const config = useRuntimeConfig();

const { data } = await useFetch(config.public.dectorBaseUrl + '/job/types', {
  mode: "cors",
  query: {
    userId: userId.value
  }
});

useState('job-types', () => data);

</script>
<style lang="sass">
@import "@/assets/style/global"
</style>
