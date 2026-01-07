<style scoped>

</style>

<template>
  <div>
    <Head>
      <Title>User ID: {{ userId }}</Title>
      <Meta name="description" content="All users" />
    </Head>
    <h1>User ID: {{ userId }}</h1>
    <p v-if="data">User: {{ data.firstName }} {{ data.lastName }}</p>
  </div>
</template>

<script setup lang="js">
  definePageMeta({
    layout: 'users'
  });

  const route = useRoute();
  const routeId = Array.isArray(route.params.id) ? route.params.id[0] : route.params.id;
  // Извлекаем числовой ID из параметра маршрута (убираем префикс "user-")
  const userId = routeId?.toString().replace('user-', '') || routeId;

  const { data } = await useFetch(`https://dummyjson.com/users/${userId}`);
</script>