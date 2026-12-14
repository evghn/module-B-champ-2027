<script setup>
import { useUserStore } from "@/stores/userStore";

const user = useUserStore();
</script>

<template>
  <section class="hero-panel mt-4">
    <div class="row align-items-center g-4">
      <div class="col-lg-6">
        <div class="kicker mb-2">Recipe platform</div>
        <h1 class="display-5 mb-3">
          Готовьте, публикуйте и находите любимые рецепты каждый день
        </h1>
        <p class="lead text-secondary mb-4">
          Открывайте новые блюда сообщества, собирайте собственную кулинарную
          библиотеку и подбирайте рецепты по ингредиентам в удобном каталоге.
        </p>
        <div class="d-flex flex-wrap gap-2 mb-4">
          <RouterLink
            to="/recipes"
            class="btn btn-primary btn-lg rounded-pill px-4"
            >Смотреть рецепты</RouterLink
          >
          <RouterLink
            to="/recipes"
            class="btn btn-outline-secondary btn-lg rounded-pill px-4"
            >Создать аккаунт</RouterLink
          >
        </div>
        <div class="d-flex flex-wrap gap-2">
          <span class="stats-pill"
            ><i class="bi bi-stars"></i> Свежие рецепты сообщества</span
          >
          <span class="stats-pill"
            ><i class="bi bi-basket"></i> Подбор по ингредиентам</span
          >
          <span class="stats-pill"
            ><i class="bi bi-bell"></i> Живые уведомления</span
          >
        </div>
      </div>
      <div class="col-lg-6">
        <img
          src="../assets/img/dish-hero.svg"
          class="img-fluid rounded-5 border"
          alt="Блюдо"
        />
      </div>
    </div>
  </section>

  <section class="row g-4 mt-1">
    <div class="col-md-6 col-xl-4">
      <article class="surface-card h-100 position-relative">
        <div class="kicker mb-2">Открывайте</div>
        <h3 class="h4 mb-3">Публичный каталог рецептов</h3>
        <p class="text-secondary">
          Находите рецепты по калорийности, времени приготовления и дате
          публикации. Открывайте карточку блюда и изучайте состав.
        </p>
        <RouterLink to="/recipes" class="stretched-link text-decoration-none"
          >Перейти к каталогу</RouterLink
        >
      </article>
    </div>
    <div class="col-md-6 col-xl-4">
      <article class="surface-card h-100 position-relative">
        <div class="kicker mb-2">Собирайте</div>
        <h3 class="h4 mb-3">Подбор по ингредиентам</h3>
        <p class="text-secondary">
          Перетаскивайте нужные продукты и быстро получайте список рецептов,
          которые действительно можно приготовить.
        </p>
        <RouterLink
          v-if="user.isAuth"
          to="/constructor"
          class="stretched-link text-decoration-none"
        >
          Открыть подбор
        </RouterLink>
      </article>
    </div>
    <div class="col-md-6 col-xl-4">
      <article class="surface-card h-100 position-relative">
        <div class="kicker mb-2">Публикуйте</div>
        <h3 class="h4 mb-3">Создавайте свои рецепты</h3>
        <p class="text-secondary">
          Добавляйте авторские блюда, редактируйте состав, обновляйте
          изображения и управляйте собственными публикациями.
        </p>
        <RouterLink
          v-if="user.isAuth"
          to="/recipe-create"
          class="stretched-link text-decoration-none"
        >
          Создать рецепт
        </RouterLink>
      </article>
    </div>
  </section>
</template>

<style scoped></style>
