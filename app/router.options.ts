import type {RouterConfig} from '@nuxt/schema'
import JobTypesList from "@/pages/jobs/index.vue";
import JobType from "@/pages/jobs/[type]/index.vue";

export default <RouterConfig>{
  routes: (_routes) => [
    {
      name: 'jobs',
      meta: {
        title: 'Jobs'
      },
      path: '/',
      component: JobTypesList,
      children: [
        {
          name: 'job-type',
          path: '/jobs/:type',
          component: JobType,
          children: [
            {
              name: 'jobs-list',
              path: '/jobs/:type/list',
              component: () => import('@/pages/jobs/[type]/list.vue').then(r => r?.default || r),
              meta: {
                title: 'List'
              }
            },
            {
              name: 'jobs-add',
              path: '/jobs/:type/add',
              component: () => import('@/pages/jobs/[type]/add.vue').then(r => r?.default || r),
              meta: {
                title: 'Add'
              }
            }
          ]
        },
      ],
    },
  ],
}
