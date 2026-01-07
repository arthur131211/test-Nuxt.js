<style scoped>
  h1 {
    color: red;
  }
</style>

<template>
  <div>
    <div class="d-flex justify-content-center">
      <h1>Home page</h1>
    </div>
    <Alert color="primary" class="d-flex justify-content-center align-items-center">
      {{ data.message }}
    </Alert>

    <NuxtPage />
  </div>
</template>

<script setup>
  const { data } = await useFetch('/api/example', {
    method: 'post',
    body: { name: 'Alex', id: 1 }
  });
</script>

