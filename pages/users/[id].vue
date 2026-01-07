<style scoped>

</style>

<template>
  <div>
    <h1>User ID: {{ $route.params.id }}</h1>
    <p>User: {{ data.firstName }} {{ data.lastName }}</p>
  </div>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: 'users'
  });

  const route = useRoute();
  const userId = route.params.id;

  const { data } = await useFetch(`https://dummyjson.com/users/${userId}`);
</script>