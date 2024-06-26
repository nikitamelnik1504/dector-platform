<template>
  <q-table
      class="bg-transparent text-white shadow-0 full-width loading q-table--dark"
      :rows="tableRows"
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

const tableRows = [
  {id: 1, title: 'KIA Proposal', status: 'Pending', createDate: '2024-06-24'},
  {id: 2, title: 'BMW M3-M5 Check', status: 'Done', createDate: '2024-06-24'},
];

useTitle('List');
</script>
