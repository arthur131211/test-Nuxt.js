<style scoped>

</style>

<template>
  <div>
    <h2>Contact Information</h2>

    <form @submit.prevent="submitForm">
      <input type="text" id="name" v-model="name" class="form-control" placeholder="Введите имя"><br>
      <input type="email" id="email" v-model="email" class="form-control" placeholder="Введите email"><br>
      <textarea name="message" id="message" v-model="message" class="form-control" placeholder="Введите сообщение"></textarea><br>
      <button type="submit" class="btn btn-primary" :disabled="isSub">
        {{ isSub ? 'Отправляем...' : 'Отправить' }}
      </button>
    </form>

    <p v-if="resultMessage" class="mt-3 alert alert-success">
      {{ resultMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';

  useHead({
    title: 'Contact Us',
    meta: [
      {name: 'description', content: 'Contact page for users to reach out'},
    ],
  });

  const name = ref<string>('');
  const email = ref<string>('');
  const message = ref<string>('');
  const isSub = ref<boolean>(false);
  const resultMessage = ref<string>('');

  const submitForm = async () => {
    isSub.value = true;
    resultMessage.value = '';

    const { error } = await useFetch('/api/contact', {
      method: 'post',
      body: {
        name: name.value,
        email: email.value,
        message: message.value
      }
    });

    if (error.value)
      resultMessage.value = 'Error' + error.value;
    else {
      resultMessage.value = 'All is success';
      name.value = '';
      email.value = '';
      message.value = '';
      isSub.value = false;
    }
  }
</script>