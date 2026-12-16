<script setup>
import { useUserStore } from "@/stores/userStore";
import { RouterLink, useRouter } from "vue-router";
import ToastItem from "./ToastItem.vue";

const userStore = useUserStore();
const router = useRouter();

const logout = async () => {
  try {
    const res = await userStore.logout();
    if (res) {
      router.push("/");
    }
  } catch (error) {}
};
</script>
<template>
  <div>
    <div class="container">
      <nav
        class="navbar navbar-expand-lg px-4 py-3 navbar-glass flex-wrap gap-2"
      >
        <RouterLink
          to="/"
          class="navbar-brand d-flex align-items-center gap-3 fw-semibold"
        >
          <span class="brand-mark"><i class="bi bi-egg-fried"></i></span
          ><span>RecipeFlow</span>
        </RouterLink>

        <div v-if="userStore.user" class="ms-auto d-flex flex-wrap gap-2">
          <RouterLink
            to="/recipes"
            class="btn btn-outline-secondary rounded-pill px-3 nav-pill"
            >Все рецепты</RouterLink
          >
          <RouterLink 
            to="/constructor"
            class="btn btn-outline-secondary rounded-pill px-3 nav-pill"
            >Конструктор</RouterLink
          >          
        </div>
        <div class="ms-auto d-flex flex-wrap gap-2">
          <div v-if="!userStore.isAuth" class="ms-auto d-flex flex-wrap gap-2">
            <RouterLink
              :to="{ name: 'login' }"
              class="btn btn-sm btn-outline-secondary rounded-pill px-3"
            >
              Вход
            </RouterLink>
            <RouterLink
              :to="{ name: 'register' }"
              class="btn btn-sm btn-primary rounded-pill px-3"
            >
              Регистрация
            </RouterLink>
          </div>
          <div v-else>
            <a
              href="#"
              @click.prevent="logout"
              class="btn btn-sm btn-outline-secondary rounded-pill px-3 py-2"
              >Выход</a
            >
          </div>
        </div>
      </nav>
    </div>
    <ToastItem v-if="router.name === 'recipies'"></ToastItem>
    <div class="container page-shell">
      <slot></slot>
    </div>
    <footer
      class="site-footer container py-4 d-flex justify-content-between flex-wrap gap-2"
    >
      <span>© 2027 RecipeFlow</span><span>Платформа рецептов</span>
    </footer>
  </div>
</template>
<style scoped></style>
