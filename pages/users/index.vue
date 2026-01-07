<style scoped>
    li {
        list-style: none;
    }

    ul.ulli {
        padding: 0;
        gap: 15px;
    }

    .lili {
        position: relative;
    }

    .lili a {
        text-decoration: none;
        display: inline-block;
        cursor: pointer;
        pointer-events: auto;
    }
</style>

<template>
    <div>
        <Head>
            <Title>All users from website</Title>
            <Meta name="description" content="List of all users on the website" />
        </Head>
        <h1>All users</h1>
        <ul class="ulli d-flex flex-wrap list-unstyled gap-3 justify-content-between">
            <li class="lili" v-for="user in users" :key="user.id">
               <UserLink :user="user" />
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue';

    definePageMeta({
        layout: 'users',
    });

    /* const users = ref([
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' }
    ]); */

    const { data }: { data: any } = await useFetch('https://dummyjson.com/users');
    const users = computed(() => data.value?.users || []);
</script>
