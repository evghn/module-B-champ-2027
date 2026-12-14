<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<script setup></script>
<template>
  <div class="state-card text-center mt-5 py-5">
    <div class="display-3 display-font mb-2">404</div>
    <h1 class="h3 mb-3">Страница не найдена</h1>
    <p class="text-secondary mb-4">
      Возможно, рецепт был удалён или ссылка неверная.
    </p>
    <RouterLink to="/recipes" class="btn btn-primary rounded-pill px-4"
      >К рецептам</RouterLink
    >
  </div>
</template>

<style></style>
