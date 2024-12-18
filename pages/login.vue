<template>
    <div class="login-page">
      <div class="header">
        <div class="logo-box">
          <!-- <img src="/dector-logo.svg" alt="Dector Platform" class="logo" /> -->
          <span class="platform-name">Dector Platform</span>
        </div>
      </div>
      <div class="center-content">
        <h1 class="title">Log in</h1>
        <div class="q-gutter-md">
          <p class="subtitle">Login to get access to the main functionality of the Dector Platform</p>
          <q-form @submit.prevent="handleLogin" class="login-form">
            <label class="field-label">Email</label>
            <q-input standout="bg-teal text-white" v-model="email" type="email" label="Email" required/>

            <input v-model="email" type="email" class="input-field" required />
  
            <label class="field-label">Password</label>
            <input v-model="password" type="password" class="input-field" required />
  
            <div class="buttons-row">
              <button type="button" class="text-button">Forgot the password</button>
              <button type="submit" class="action-button">Login</button>
            </div>
          </q-form>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useNuxtApp, useRoute, useRouter } from '#app';
  import { useJobTypes } from '~/composables/useJobTypes';
  
  const router = useRouter();
  const route = useRoute();
  const email = ref('');
  const password = ref('');
  let auth;
  
  onMounted(() => {
    const nuxtApp = useNuxtApp();
    auth = nuxtApp.$auth; 
  });
  
  const handleLogin = async () => {
    if (!process.client || !auth) {
      alert('Auth is not ready');
      return;
    }
  
    const success = await auth.login(email.value, password.value);
  
    if (success) {
      await auth.ensureUser();
      const jobTypes = await useJobTypes();
      console.log('Job types after login:', jobTypes);
      const redirectUrl = decodeURIComponent(route.query.redirect || "/");
      router.replace(redirectUrl);
    } else {
      alert('Invalid email or password');
    }
  };
  </script>
  