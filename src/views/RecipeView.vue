<script setup>
import ModalDialog from "@/components/ModalDialog.vue";
import { fetchApi, formatCoockTime, formatTime, title } from "@/config";
import { useUserStore } from "@/stores/userStore";
import { onMounted, ref, Teleport, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const recipe = ref(null);
const modalIsOpen = ref(false);
const isDelete = ref(false);

const goBack = () => {
  router.push("/recipes");
};

const goEdit = () => {
  router.push("/recipes");
};

const modalShow = () => {
  modalIsOpen.value = true;
};

watch(
  () => isDelete.value,
  (is_delete) => {
    if (is_delete) {
      console.log("delete");
    }
  },
);

onMounted(async () => {
  const res = await fetchApi(`recipes/${route.params.id}`);
  console.log(res);

  if (res?.id) {
    recipe.value = res;
    document.title = `${recipe.name} ${title}`;
  }
  // product.value = res.data;

  // перезаписываем заголовок, поставленный хуком
});
</script>

<template>
  <div>
    <div v-if="recipe" class="row g-4 mt-4">
      <div class="col-lg-6">
        <img
          :src="recipe.image_url"
          class="recipe-cover border"
          alt="Крем-суп из тыквы"
        />
      </div>
      <div class="col-lg-6">
        <section class="recipe-panel p-4 h-100">
          <div class="kicker mb-2">Recipe details</div>
          <h1 class="display-font mb-3">{{ recipe.name }}</h1>
          <p class="lead text-secondary">
            {{ recipe.description }}
          </p>
          <div class="metric-list mb-4">
            <div class="metric-chip">
              <small>Калорийность</small
              ><strong>{{ recipe.calorie }} ккал</strong>
            </div>
            <div class="metric-chip">
              <small>Время приготовления</small
              ><strong>{{ formatCoockTime(recipe.coocking_time) }}</strong>
            </div>
            <div class="metric-chip">
              <small>Создан</small
              ><strong>{{ formatTime(recipe.updated_at) }}</strong>
            </div>
          </div>
          <h2 class="h5 mb-3">Ингредиенты</h2>
          <div class="table-responsive">
            <table class="table table-soft align-middle mb-0">
              <thead>
                <tr>
                  <th>Ингредиент</th>
                  <th>Количество</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, key) of recipe.ingredients" :key>
                  <td>{{ item.name }}</td>
                  <td>{{ item.description }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="d-flex flex-wrap gap-2 mt-4">
            <a
              @click.prevent="goBack"
              class="btn btn-outline-secondary rounded-pill"
              href="recipes.html"
              ><i class="bi bi-arrow-left"></i> К рецептам</a
            >
            <a
              v-if="userStore.user && recipe.user_id === userStore.user.id"
              @click="goEdit"
              class="btn btn-primary rounded-pill"
              href="recipe-edit.html"
              ><i class="bi bi-pencil-square"></i> Редактировать</a
            >
            <button
              v-if="userStore.user && recipe.user_id === userStore.user.id"
              class="btn btn-outline-danger rounded-pill"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              @click="modalShow"
            >
              <i class="bi bi-trash"></i> Удалить
            </button>
          </div>
        </section>
      </div>
    </div>
    <Teleport to="body">
      <ModalDialog
        v-model="modalIsOpen"
        v-model:isDelete="isDelete"
      ></ModalDialog>
    </Teleport>
  </div>
</template>

<style scoped></style>
