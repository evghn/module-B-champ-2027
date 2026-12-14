<script setup>
import { errorsApi } from "@/config";
import { useUserStore } from "@/stores/userStore";
import { ref } from "vue";
import { useRouter } from "vue-router";

const userStore = useUserStore();
const router = useRouter();

const form = ref({
  email: "q@q.q",
  password: "111111",
});

const formError = ref({});

const login = async () => {
  try {
    const res = await userStore.login(form.value);
    if (res) {
      router.push("/");
    } else {
      formError.value = errorsApi.value;
    }
  } catch (error) {
    console.log(error.message);
  }
};
</script>

<template>
  <div class="row justify-content-center mt-4">
    <div class="col-lg-6 col-xl-5">
      <section class="form-shell p-4 p-lg-5">
        <div class="kicker mb-2">Добро пожаловать</div>
        <h1 class="display-font h2 mb-2">Вход в аккаунт</h1>
        <p class="text-secondary mb-4">
          Войдите, чтобы управлять своими рецептами и публиковать новые блюда.
        </p>
        <form novalidate>
          <div class="mb-3">
            <label class="form-label" for="email">Email</label>
            <input
              class="form-control is-invalid"
              :class="{ 'is-invalid': formError?.email }"
              id="email"
              name="email"
              type="email"
              value="anya@example.com"
              autocomplete="email"
              v-model="form.email"
            />
            <div class="invalid-feedback">
              {{ formError?.email }}
            </div>
          </div>
          <div class="mb-3">
            <label class="form-label" for="password">Пароль</label>
            <input
              class="form-control"
              :class="{ 'is-invalid': formError?.password }"
              id="password"
              name="password"
              type="password"
              autocomplete="new-password"
              v-model="form.password"
            />
            <div class="invalid-feedback">
              {{ formError?.password }}
            </div>
          </div>
          <div class="d-grid gap-2 mt-4">
            <button
              class="btn btn-primary btn-lg rounded-pill"
              type="submit"
              @click.prevent="login"
            >
              Войти
            </button>
            <RouterLink
              to="/register"
              class="btn btn-outline-secondary rounded-pill"
            >
              Создать аккаунт
            </RouterLink>
          </div>
        </form>
        <hr class="my-4" />
        <div class="surface-card p-3">
          <div class="small text-secondary mb-2">После входа вы сможете</div>
          <div class="d-flex flex-wrap gap-2">
            <span class="stats-pill"
              ><i class="bi bi-journal-plus"></i> Публиковать рецепты</span
            >
            <span class="stats-pill"
              ><i class="bi bi-pencil-square"></i> Редактировать свои
              блюда</span
            >
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
