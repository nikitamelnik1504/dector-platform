export default defineNuxtRouteMiddleware(async (to, from) => {
  const userState = useState('user', () => null);
  const { $auth } = useNuxtApp();

  const isAuth = await $auth.isAuthenticated();

  if (!isAuth && to.path !== '/login')
    return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`);

  if (!isAuth && to.path === '/login')
    userState.value = null;

  if (isAuth && !userState.value)
    await $auth.ensureUser();

  if (isAuth && to.path === '/login')
    return navigateTo(decodeURIComponent(useRoute().query.redirect || "/"));
});
