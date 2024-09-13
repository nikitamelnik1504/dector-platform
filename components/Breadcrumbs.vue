<template>
  <q-breadcrumbs>
    <q-breadcrumbs-el v-for="(item, key) in breadcrumbs" :key="key" :to="item"
                      class="text-white" :label="item.meta.title"/>
    <!--      <q-breadcrumbs-el label="Docs" icon="widgets" to="/start/pick-quasar-flavour"/>-->
  </q-breadcrumbs>
</template>

<script setup lang="ts">
import {ref} from "vue";

const $route = useRoute();

const breadcrumbs = ref([]);

function buildBreadcrumbs() {
  const routes = $route.matched;

  const jobTypes = useState('job-types');

  for (const route of routes) {
    if (route.name === 'job-type') {
      const currentJobType = jobTypes.value.find(o => o.id === useRoute().params.job_type);
      route.meta.title = currentJobType.name;
    }
  }

  breadcrumbs.value = routes;
}

buildBreadcrumbs()
watch(() => $route.path, buildBreadcrumbs);
</script>