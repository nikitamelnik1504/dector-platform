import { useJobTypes } from '~/composables/useJobTypes';

export default defineNuxtRouteMiddleware(async () => {
  if (useState('user').value)
    await useJobTypes();
});