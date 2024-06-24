<template>
  <div v-show="$route.name === 'job-type'" class="full-width flex items-center justify-center">
    <h5 class="q-ma-none text-bold">Please select an action</h5>
  </div>
  <NuxtPage/>
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";

const jobTypes = useState('job-types');
const currentJobType = jobTypes.value.find(o => o.id === useRoute().params.type);

useTitle(useRoute().meta.title + ' - ' + currentJobType.name);
</script>
