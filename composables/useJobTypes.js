export const useJobTypes = async () => {
    const user = useState('user');
  
    if (user.value) {
      const userId = useState('dector-user', () => user.value.dectorId);
      const config = useRuntimeConfig();
  
      const { data } = await useFetch(config.public.dectorBaseUrl + '/job/types', {
        mode: "cors",
        query: { userId: userId.value }
      });
  
      useState('job-types', () => data.value);
      console.log(data.value);
  
      return data.value;
    }
  
    return null;
  };