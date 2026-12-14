import { title } from "@/config.js";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "main",
    component: () => import("../views/MainView.vue"),
    meta: { title: "Главная" },
  },
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginView.vue"),
    meta: { title: "Вход" },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("../views/RegisterView.vue"),
    meta: { title: "Регистрация" },
  },
  {
    path: "/recipes",
    name: "recipes",
    component: () => import("../views/RecipiesView.vue"),
    meta: { title: "Рецепты" },
  },
  {
    path: "/recipes/:id",
    name: "recipe",
    component: () => import("../views/RecipeView.vue"),
    meta: { title: "Рецепт" },
  },
  {
    path: "/recipe-edit/:id",
    name: "recipe-edit",
    component: () => import("../views/RecipeEditView.vue"),
    meta: { title: "Рецепт" },
  },

  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("../views/NotFondView.vue"),
    meta: { title: "Страница не найдена" },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.afterEach((to) => {
  document.title = `${to.meta.title} ${title}`;
});

export default router;
