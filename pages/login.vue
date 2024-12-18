<template>
    <div class="login-page">
      <div class="header">
        <span class="platform-name">Dector Platform</span>
      </div>
  
      <!-- Зменшуємо відстань між "Log in" і картою: робимо margin-bottom меншим -->
      <h1 class="title">Log in</h1>
  
      <q-card class="login-card q-card text-white" bordered>
        <q-card-section class="card-section">
          <!-- Збільшимо відстань між цим текстом і формою через стилі нижче -->
          <p class="subtitle">Login to get access to the main functionality of the Dector Platform</p>
          <q-form @submit.prevent="handleLogin" class="q-gutter-md form-content">
            <!-- Зменшуємо відстань між написами над інпутами та самими інпутами через margin -->
            <p class="field-caption">Email</p>
            <q-input
              v-model="email"
              filled
              outlined
              dense
              class="auth-input"
              required
            />
  
            <p class="field-caption">Password</p>
            <q-input
              v-model="password"
              filled
              outlined
              dense
              class="auth-input"
              type="password"
              required
            />
  
            <div class="row justify-between items-center buttons-row-mod">
              <button type="button" class="text-button">Forgot the password</button>
              <q-btn type="submit" label="Login" class="login-button" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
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
  
 