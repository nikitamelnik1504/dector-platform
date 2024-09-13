<template>
  <div class="col-12 q-pa-md">
    <div class="row q-mb-md">
      <div class="col-12 col-sm-4">
        <h6 class="q-mx-none q-ma-none text-weight-bolder" style="font-size: 14px">Title</h6>
        <q-input outlined />
      </div>
    </div>
    <div class="row q-mb-md">
      <div class="col-12 col-sm-4">
      </div>
    </div>
    <div class="row q-mb-md">
      <div class="col-12 col-sm-4">
      </div>
    </div>
    <div class="row">
      <div class="col-12">
        <q-btn no-caps >Add Job</q-btn>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const config = useRuntimeConfig();
const $route = useRoute();

const jobProperties = (await useFetch(config.public.dectorBaseUrl + '/job/properties', {
  mode: "cors",
  query: {
    userId: useState('dector-user'),
    type: $route.params.job_type,
  }
})).data;

</script>