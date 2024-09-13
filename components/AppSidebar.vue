<template>
  <q-drawer show-if-above v-model="leftDrawerOpen().value" :width="330" side="left"
            class="q-pt-sm q-px-md bg-primary q-pb-md">
    <div class="drawer-menu q-pa-md full-height full-width rounded-borders">
      <div class="flex column items-center menu-links">
        <div v-show="$route.name !== 'home'" class="full-width q-pl-md q-py-sm">
          <a href="#" @click="$router.back()" class="text-left text-white text-weight-bolder">Back</a>
        </div>
        <router-link v-for="(route, index) in menuItems" :key="index" :to="route"
                     class="full-width text-white q-py-sm q-px-lg q-mt-sm rounded-borders text-bold">
          {{ route.meta.title }}
        </router-link>
      </div>
    </div>
  </q-drawer>
</template>

<script setup lang="ts">
import {ref} from "vue";
import type {RouteLocationNormalizedLoaded, RouteRecordRaw} from "vue-router";

const $route = useRoute();
const $router = useRouter();

const menuItems = ref([]);

function leftDrawerOpen() {
  return useState('sidebar');
}

function findChildRoutes(currentRoute: RouteLocationNormalizedLoaded, route: RouteRecordRaw): RouteRecordRaw[] | null {
  if (route.name === currentRoute.name) {
    return route.children ?? null;
  }

  // Recurse over children if they exist
  if (route.children) {
    for (let childRoute of route.children) {
      const children = findChildRoutes(currentRoute, childRoute);
      if (children !== null) {
        return children;
      }
    }
  }

  // Not found
  return null;
}

function loadChildRoutes() {
  let children = [];

  for (let route of $router.options.routes) {
    children = <RouteRecordRaw[]>findChildRoutes($route, <any>route);

    if (children !== []) {
      return children === null ? [] : children;
    }
  }

  return children;
}

function buildMenu() {
  const childRoutes = loadChildRoutes();
  let result = [];

  if (childRoutes.length === 1) {
    switch (childRoutes[0].name) {
      case 'job-type':
        const jobTypes = useState('job-types');
        for (const jobType of jobTypes.value) {
          let jobTypeRoute = Object.assign({}, childRoutes[0]);
          jobTypeRoute.params = {
            'job_type': jobType.id
          };
          jobTypeRoute.meta = {
            title: jobType.name
          };
          result.push(jobTypeRoute);
        }
        break;
      default:
        result.push(childRoutes[0])
        break;
    }
  } else {
    result = result.concat(childRoutes);
  }

  menuItems.value = result;
}

buildMenu();
watch(() => $route.path, buildMenu);
</script>
