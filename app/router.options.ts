import type {RouterConfig} from '@nuxt/schema'

export default <RouterConfig>{
  routes: (_routes) => [
    {
      name: 'jobs',
      meta: {
        title: 'Jobs'
      },
      path: '/',
      component: () => import('~/pages/jobs/index.vue').then(r => r.default || r),
      children: [
        {
          path: '/jobs/:type/list',
          component: () => import('~/pages/jobs/[type]/list.vue').then(r => r.default || r)
        }
      ],
    }
  ],
}
