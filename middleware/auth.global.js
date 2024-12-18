import { useJobTypes } from '~/composables/useJobTypes';

export default defineNuxtRouteMiddleware(async (to, from) => {
  const userState = useState('user', () => null);
  const nuxtApp = useNuxtApp();
  const { $auth } = nuxtApp;
  if (!await $auth.isAuthenticated() && to.path !== '/login') {
    const redirectUrl = encodeURIComponent(to.fullPath);
    return navigateTo(`/login?redirect=${redirectUrl}`);
  }
  if (await $auth.isAuthenticated()) {
      if(!userState.value){
        await $auth.ensureUser();

        const jobTypes = await useJobTypes();
        console.log(jobTypes);

      } 
      if (to.path === '/login') {
        const route = useRoute();
        const redirectUrl = decodeURIComponent(route.query.redirect || "/");
        return navigateTo(redirectUrl);
      }
  }else if (!await $auth.isAuthenticated()) {
        userState.value = null;
  }
});
