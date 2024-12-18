export default defineNuxtPlugin((nuxtApp) => {
  const tokenCookie = useCookie('token', {
    maxAge: 100
  });

  const userState = useState('user', () => null);

  const login = async (email, password) => {
    try {
      const response = await $fetch('/api/users', {
        method: 'POST',
        body: { email, password }
      });

      const { accessToken } = response;

      if (accessToken) {
        tokenCookie.value = accessToken;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = () => {
    tokenCookie.value = null;
    userState.value = null;
  };

  const isAuthenticated = () => {
    return !!tokenCookie.value;
  };

  const getUser = async () => {
    if (!isAuthenticated()) return null;

    try {
      const user = await $fetch('/api/users', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${tokenCookie.value}`
        }
      });
      return user;
    } catch (error) {
      console.error('Failed to fetch user:', error);
      return null;
    }
  };

  const setUser = (userData) => {
    userState.value = userData;
  };

  const ensureUser = async () => {
    if (!isAuthenticated()) {
      setUser(null);
      return;
    }

    if (userState.value) return;

    const userData = await getUser();
    if (userData && userData.success && userData.user) {
      setUser(userData.user);
    } else {
      setUser(null);
    }
  };

  nuxtApp.provide('auth', {
    login,
    logout,
    isAuthenticated,
    getUser,
    setUser,
    ensureUser
  });
});
