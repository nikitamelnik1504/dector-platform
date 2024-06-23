<template>
  <NuxtPage/>
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";

const jobTypes = useState('job-types');
const currentJobType = jobTypes.value.find(o => o.id === useRoute().params.type);

useTitle(useRoute().meta.title + ' - ' + currentJobType.name);
</script>
