<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore()
const router = useRouter()

const username = ref('')
const password = ref('')

const loading = computed(() => store.state.auth.loading)
const error = computed(() => store.state.auth.error)

const handleLogin = async () => {
  await store.dispatch('auth/login', {
    username: username.value,
    password: password.value
  })

  if (!error.value) {
    router.push({ name: 'Dashboard' })
  }
}
</script>

<template>
  <div>
    <h1>Login</h1>
    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label for="username" class="form-label">Username</label>
        <input type="text" name="username" id="username" class="form-control" v-model.trim="username">
      </div>
      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input type="password" name="password" id="password" class="form-control" v-model="password">
      </div>
      <p class="small text-danger" v-if="error" data-cy="error-message">{{ error }}</p>
      <div class="d-grid">
        <button class="btn btn-primary" data-cy="login-button">
          Login
          <div class="spinner-border spinner-border-sm" role="status" v-if="loading">
            <span class="visually-hidden">Loading...</span>
          </div>
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped></style>