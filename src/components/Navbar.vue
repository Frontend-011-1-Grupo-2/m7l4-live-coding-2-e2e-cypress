<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore()
const router = useRouter()

const isAuthenticated = computed(() => store.getters['auth/isAuthenticated'])
const username = computed(() => store.state.auth.username)

const links = [
  'Home',
  'Dashboard',
]

const handleLogout = () => {
  store.dispatch('auth/logout')
  router.push({ name: 'Login' })
}
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Navbar</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item" v-for="link in links" :key="link">
            <RouterLink class="nav-link" active-class="active" :to="{ name: link }">{{ link }}</RouterLink>
          </li>

          <li class="nav-item" v-if="!isAuthenticated">
            <RouterLink class="nav-link" active-class="active" :to="{ name: 'Login' }">Login</RouterLink>
          </li>


        </ul>
        <div v-if="isAuthenticated" class="d-flex gap-2 align-items-center ms-auto">
          <p class="small text-muted m-0" data-cy="username-display">Hola {{ username }}</p>
          <button class="btn btn-sm btn-outline-success" @click="handleLogout" data-cy="logout-button">Logout</button>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>
