<script setup>
import RecipeItem from "@/components/RecipeItem.vue";
import { fetchApi } from "@/config";
import { computed, onBeforeMount, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const recipies = ref([]);
const response = ref(null);

const current_page = computed(() => {
  return (
    response.current_page + response.per_page * (response.current_page - 1)
  );
});

const next_page = computed(() => {});

const itemView = (data) => {
  router.push({
    name: "recipe",
    params: { id: data.id },
  });
};

onBeforeMount(async () => {
  try {
    const res = await fetchApi("recipes");
    recipies.value = [];
    if (res?.data && res.data.length) {
      recipies.value = res?.data;
      response.value = res;
    }
    console.log(res);
  } catch (error) {}
});
</script>
<template>
  <div>
    <div class="row g-4 mt-1">
      <div class="col-xl-3">
        <aside class="surface-card h-100">
          <div class="mb-3">
            <label class="form-label" for="sort">Сортировка</label>
            <select class="form-select" id="sort">
              <option value="newest_desc" selected>
                Дата создания: новые сверху
              </option>
              <option value="newest_asc">Дата создания: старые сверху</option>
              <option value="calorie_asc">Калорийность: по возрастанию</option>
              <option value="calorie_desc">Калорийность: по убыванию</option>
              <option value="time_asc">
                Время приготовления: по возрастанию
              </option>
              <option value="time_desc">
                Время приготовления: по убыванию
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label" for="q">Поиск</label>
            <input
              class="form-control"
              id="q"
              type="search"
              placeholder="Название блюда"
            />
          </div>
          <div class="row g-2">
            <div class="col-6 col-xl-12">
              <label class="form-label" for="calorieMax">Ккал, до</label>
              <input
                class="form-control"
                id="calorieMax"
                type="number"
                min="0"
              />
            </div>
            <div class="col-6 col-xl-12">
              <label class="form-label" for="timeMax">Время, до (мин)</label>
              <input class="form-control" id="timeMax" type="number" min="1" />
            </div>
          </div>
        </aside>
      </div>
      <div class="col-xl-9">
        <section class="hero-panel mb-4">
          <div class="row align-items-center g-4">
            <div class="col-lg-8">
              <div class="kicker mb-2">Recipe feed</div>
              <h1 class="display-font h2 mb-3">Все рецепты сообщества</h1>
              <p class="text-secondary mb-0">
                Подбирайте блюда по калорийности, времени приготовления и дате
                публикации. Каждая карточка ведёт на страницу с полным составом
                и описанием.
              </p>
            </div>
            <div class="col-lg-4">
              <div class="d-flex flex-column gap-2">
                <span class="stats-pill"
                  ><i class="bi bi-funnel"></i> Удобные сортировки</span
                >
                <span class="stats-pill"
                  ><i class="bi bi-clock-history"></i> Актуальная лента</span
                >
                <span class="stats-pill"
                  ><i class="bi bi-image"></i> Фото блюд</span
                >
              </div>
            </div>
          </div>
        </section>
        <div v-if="recipies.length">
          <div class="row g-4">
            <RecipeItem
              v-for="(item, key) in recipies"
              :key
              :item="item"
              @item-view="itemView"
            ></RecipeItem>
          </div>

          <nav class="mt-4" aria-label="Страницы">
            <ul class="pagination justify-content-center">
              <li class="page-item disabled">
                <span class="page-link">«</span>
              </li>
              <li
                class="page-item"
                :class="{ active: current_page === response.current_page }"
                aria-current="page"
              >
                <span class="page-link">{{ current_page }}</span>
              </li>
              <li
                class="page-item"
                :class="{ active: next_page === response.current_page }"
              >
                <a class="page-link" href="#">{{ next_page }}</a>
              </li>
              <li class="page-item"><a class="page-link" href="#">»</a></li>
            </ul>
            <p class="text-center small text-secondary mb-0">
              Показаны
              {{
                response.current_page +
                response.per_page * (response.current_page - 1)
              }}-{{
                response.per_page +
                response.per_page * (response.current_page - 1)
              }}
              из {{ response.total }}
            </p>
          </nav>
        </div>
        <div v-else class="surface-card empty-state">
          <i class="bi bi-journal-x"></i>Рецептов пока нет
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>
