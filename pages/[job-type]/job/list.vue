<template>
  <q-table
      class="bg-transparent text-white shadow-0 full-width loading q-table--dark"
      :rows="data !== null ? data : []"
      :columns="tableColumns"
      row-key="name"
      dark
  />
</template>

<script setup lang="ts">
import {useTitle} from "@vueuse/core";

const tableColumns = [
  {
    name: 'id',
    label: 'Id',
    field: 'id',
    align: 'left',
    sortable: true,
    style: 'width: 50px'
  },
  {
    name: 'title',
    label: 'Title',
    field: 'title',
    align: 'left',
    sortable: true,
    style: 'width: 100px'
  },
  {
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'left',
    sortable: true,
    style: 'width: 100px'
  },
  {
    name: 'create-date',
    label: 'Creation Date',
    field: 'createDate',
    align: 'left',
    sortable: true,
    style: 'width: 150px'
  },
];

const config = useRuntimeConfig();

const queues = (await useFetch(config.public.dectorBaseUrl + '/user/queues', {
  mode: "cors",
  query: {
    userId: useState('dector-user'),
  }
})).data;

const { data } = (await useFetch(config.public.dectorBaseUrl + '/queue/jobs', {
  mode: "cors",
  query: {
    userId: useState('dector-user'),
    queueId: queues.value ? queues.value[0] : null, // @todo Implement a multiple Queues for a single user in 2.0.0.
  }
}));

useTitle('List');
</script>
