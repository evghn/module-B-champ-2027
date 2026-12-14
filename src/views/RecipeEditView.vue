<script setup>
import { fetchApi, formatCoockTime, formatTime, title } from "@/config";
import { useUserStore } from "@/stores/userStore";
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const recipe = ref(null);

const goBack = () => {
  router.push("/recipes");
};

const goEdit = () => {
  router.push("/recipes");
};

onMounted(async () => {
  const res = await fetchApi(`recipes/${route.params.id}`);
  console.log(res);

  if (res?.id) {
    recipe.value = res;
    document.title = `${recipe.name} ${title}`;
  }
});
</script>

<template></template>

<style scoped></style>
