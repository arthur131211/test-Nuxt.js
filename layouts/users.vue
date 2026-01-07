<style scoped>
  header ul {
    list-style: none;
    padding: 0;
    display: flex;
    gap: 20px;
    display: flex;
    justify-content: center;
  }

  header a:not(.router-link-exact-active):hover {
    text-decoration: underline;
  }

  header a.router-link-exact-active {
    color: #ffb636!important;
    font-weight: 500;
  }
</style>

<template>
  <div>
    <header class="bg-dark p-3">
      <ul class="nav container">
        <li class="nav-item"><NuxtLink class="nav-link text-white" to="/">Главное</NuxtLink></li>
        <li class="nav-item"><NuxtLink class="nav-link text-white" to="/contact">Контакты</NuxtLink></li>
        <li class="nav-item"><NuxtLink class="nav-link text-white" to="/users/">Пользователи</NuxtLink></li>
      </ul>
    </header>

    <div class="container py-4">
        <slot />
    </div>

    <footer class="bg-dark p-3">
        <p class="text-white container">All rights reserved &copy; 2026</p>
    </footer>
  </div>
</template>

<script setup lang="ts">

</script>

