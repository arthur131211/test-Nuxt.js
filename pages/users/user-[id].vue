<style scoped>

</style>

<template>
  <div>
    <h1>User ID: {{ $route.params.id }}</h1>
    <p v-if="data">User: {{ data.firstName }} {{ data.lastName }}</p>
  </div>
</template>

<script setup lang="js">
  definePageMeta({
    layout: 'users'
  });

  const route = useRoute();
  const userId = Array.isArray(route.params.id) ? route.params.id[0] : route.params.id;

  const { data } = await useFetch(`https://dummyjson.com/users/${userId}`);
</script>