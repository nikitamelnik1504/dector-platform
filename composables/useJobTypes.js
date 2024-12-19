export const useJobTypes = async () => {
  const user = useState('user');
  
  const jobTypes = useState('job-types', () => []);

  if (user.value) {
    const userId = useState('dector-user', () => user.value.dectorId);
    const config = useRuntimeConfig();

    const { data } = await useFetch(config.public.dectorBaseUrl + '/job/types', {
      mode: "cors",
      query: { userId: userId.value }
    });

    jobTypes.value = data.value ? data.value : []
  }

  return null;
};
