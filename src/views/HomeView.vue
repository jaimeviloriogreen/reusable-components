<script setup lang="ts">
  import { useFetch } from "@/composables/useFetch";
  import { onMounted } from "vue";

  interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
  }

  const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

  const { data, loading, error, httpClient } = useFetch<Post[]>(BASE_URL);

  const insertPost = async () => {
    await httpClient.post({
      title: "La lectura",
      body: "Leer es bueno para la mente",
      userId: 101,
    });

    if (!error.value) {
      console.log(`Post creado`, data.value);
      await httpClient.get();
    }
  };

  // createData();

  // OnMounted se ejecuta cuando se carga un componente
  onMounted(async () => await httpClient.get());
</script>
<template>
  <main>
    <button @click="insertPost" :disabled="loading">Crear post</button>
    <p v-if="loading">Cargando usuarios...</p>

    <p v-else-if="error">Error: {{ error }}</p>
    <ul>
      <li v-for="post in data" :key="post.id">{{ post.id }} - {{ post.title }}</li>
    </ul>
  </main>
</template>
