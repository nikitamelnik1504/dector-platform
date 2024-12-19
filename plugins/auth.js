export default defineNuxtPlugin((nuxtApp) => {
  const tokenCookie = useCookie('token', { maxAge: 100 });
  const userState = useState('user', () => null);

  const login = async (email, password) => {
    try {
      const { accessToken } = await $fetch('/api/users', {
        method: 'POST',
        body: { email, password },
      });
      if (accessToken) tokenCookie.value = accessToken;
      return !!accessToken;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = () => {
    tokenCookie.value = null;
    userState.value = null;
  };

  const isAuthenticated = () => !!tokenCookie.value;

  const getUser = async () => {
    if (!isAuthenticated()) return null;
    try {
      return await $fetch('/api/users', {
        method: 'GET',
        headers: { Authorization: `Bearer ${tokenCookie.value}` },
      });
    } catch (error) {
      console.error('Failed to fetch user:', error);
      return null;
    }
  };

  const setUser = (userData) => (userState.value = userData || null);

  const ensureUser = async () => {
    if (!isAuthenticated() || userState.value) return;
    const userData = await getUser();
    setUser(userData?.success ? userData.user : null);
  };

  nuxtApp.provide('auth', { login, logout, isAuthenticated, getUser, setUser, ensureUser });
});
