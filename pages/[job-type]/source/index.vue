<template>
  <div v-show="$route.name === 'source'" class="full-width q-pa-sm">
    <div class="row">
      <div v-for="source of sources" class="col-12 col-sm-6 col-md-4 col-lg-3 q-pa-sm">
        <q-card flat bordered dark class="my-card">
          <q-card-section class="q-py-sm">
            <div class="text-h6 text-center">{{ source.name }}</div>
          </q-card-section>
<!--          <q-card-section class="q-pt-none text-center" />-->
        </q-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const config = useRuntimeConfig();

const sources = ref([]);

const sourceIds = (await useFetch(config.public.dectorBaseUrl + '/user/sources', {
  mode: "cors",
  query: {
    userId: useState('dector-user'),
  }
})).data;

for (const sourceId of sourceIds.value) {
  const source = (await useFetch(config.public.dectorBaseUrl + '/source/get', {
    mode: "cors",
    query: {
      userId: useState('dector-user'),
      sourceId: sourceId,
    }
  })).data;

  sources.value.push(source.value);
}


</script>