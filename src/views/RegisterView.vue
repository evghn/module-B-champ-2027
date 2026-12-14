<script setup>
import { clearErrors, errorsApi, fetchApi } from "@/config";
import { useUserStore } from "@/stores/userStore";
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";

const user = useUserStore();
const router = useRouter();

const form = ref({
  name: "q",
  email: "q@q.q",
  password: "111111",
  confirmPassword: "111111",
});

const agree = ref(false);
const formError = ref({});

const register = async () => {
  if (agree.value) {
    try {
      const data = await fetchApi("registration", form.value, {
        method: "POST",
      });

      if (data.success) {
        router.push("/login");
      } else {
        clearErrors(data.errors);
        formError.value = errorsApi.value;
      }
    } catch (error) {
      console.log(error);
    }
  }
};
</script>

<template>
  <div class="row justify-content-center mt-4">
    <div class="col-lg-8 col-xl-7">
      <section class="form-shell p-4 p-lg-5">
        <div class="kicker mb-2">Регистрация</div>
        <h1 class="display-font h2 mb-2">Создание аккаунта</h1>
        <p class="text-secondary mb-4">
          После успешной регистрации пользователь переходит на страницу
          авторизации.
        </p>
        <!-- POST /api/registration {name, email, password, confirmPassword}; ошибки 422 по полям -->
        <form novalidate>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label" for="name">Имя</label>
              <input
                class="form-control"
                :class="{ 'is-invalid': formError.name }"
                id="name"
                name="name"
                type="text"
                autocomplete="name"
                v-model="form.name"
              />
              <div class="invalid-feedback">{{ formError.name }}</div>
            </div>
            <div class="col-md-6">
              <label class="form-label" for="email">Email</label>
              <input
                class="form-control"
                :class="{ 'is-invalid': formError.email }"
                id="email"
                name="email"
                type="email"
                value="anya@example.com"
                autocomplete="email"
                v-model="form.email"
              />
              <div class="invalid-feedback">
                {{ formError.email }}
              </div>
            </div>
            <div class="col-md-6">
              <label class="form-label" for="password">Пароль</label>
              <input
                class="form-control"
                :class="{ 'is-invalid': formError.password }"
                id="password"
                name="password"
                type="password"
                autocomplete="new-password"
                v-model="form.password"
              />
              <div class="form-text">Не менее 6 символов</div>
              <div class="invalid-feedback">
                {{ formError.password }}
              </div>
            </div>
            <div class="col-md-6">
              <label class="form-label" for="confirmPassword"
                >Повторный пароль</label
              >
              <input
                class="form-control"
                :class="{ 'is-invalid': formError.confirmPassword }"
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autocomplete="new-password"
                v-model="form.confirmPassword"
              />
              <div class="invalid-feedback">
                {{ formError.confirmPassword }}
              </div>
            </div>
            <div class="col-12">
              <div class="border rounded-4 p-3 bg-white">
                <div class="d-flex align-items-start gap-3">
                  <input
                    class="form-check-input mt-1 flex-shrink-0"
                    type="checkbox"
                    id="agree"
                    v-model="agree"
                  />
                  <label class="form-check-label mb-0" for="agree"
                    >Согласен на обработку персональных данных</label
                  >
                </div>

                <div v-if="!agree" class="d-block invalid-feedback mt-2">
                  Необходимо подтвердить согласие перед отправкой.
                </div>
              </div>
            </div>
          </div>
          <div class="d-flex flex-wrap gap-2 mt-4">
            <button
              class="btn btn-primary btn-lg rounded-pill px-4"
              type="submit"
              :class="{ disabled: !agree }"
              @click.prevent="register"
            >
              Зарегистрироваться
            </button>
            <RouterLink
              to="/login"
              class="btn btn-outline-secondary rounded-pill px-4 d-flex align-items-center"
            >
              У меня есть аккаунт
            </RouterLink>
          </div>
        </form>
      </section>
    </div>
  </div>
</template>
