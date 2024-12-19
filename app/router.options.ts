import type {RouterConfig} from '@nuxt/schema'
import Home from "@/pages/index.vue";
import DectorActionTypes from "~/pages/[job-type]/index.vue";
import DectorJobActions from "~/pages/[job-type]/job/index.vue";
import DectorJobList from "~/pages/[job-type]/job/list.vue";
import DectorJobAdd from "~/pages/[job-type]/job/add.vue";
import DectorSourceList from "~/pages/[job-type]/source/index.vue";
import DectorDestinationList from "~/pages/[job-type]/destination/index.vue";
import LoginPage from "~/pages/login.vue";

export default <RouterConfig>{
  routes: (_routes) => [
    {
      name: 'home',
      meta: {
        title: 'Home'
      },
      path: '/',
      component: Home,
      children: [
        {
          name: 'job-type',
          path: '/:job_type',
          component: DectorActionTypes,
          children: [{
            name: 'job',
            path: '/:job_type/job',
            component: DectorJobActions,
            meta: {
              title: 'Job',
            },
            children: [
              {
                name: 'job-list',
                path: '/:job_type/job/list',
                component: DectorJobList,
                meta: {
                  title: 'List'
                }
              },
              {
                name: 'job-add',
                path: '/:job_type/job/add',
                component: DectorJobAdd,
                meta: {
                  title: 'Add'
                }
              },
            ],
          },
            {
              name: 'source',
              path: '/:job_type/source',
              component: DectorSourceList,
              meta: {
                title: 'Source',
              }
            },
            {
              name: 'destination',
              path: '/:job_type/destination',
              component: DectorDestinationList,
              meta: {
                title: 'Destination',
              }
            }
          ]
        },
      ],
    },
    {
      name: 'login',
      path: '/login',
      component: LoginPage,
      meta: {
        title: 'Login',
      },
    },
  ],
}
