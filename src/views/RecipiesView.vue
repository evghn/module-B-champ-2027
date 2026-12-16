<script setup>
import RecipeItem from "@/components/RecipeItem.vue";
import { fetchApi } from "@/config";
import { computed, onBeforeMount, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const recipies = ref([]);
const response = ref(null);
const params = ref({
  sort: null,
  search: null,
  calorie: null,
  time: null,
});

const page1 = computed(() => {
  if (response.value) {
    if (response.value.current_page === response.value.last_page) {
      return response.value.current_page - 1;
    }
    return response.value.current_page;
  }
  return 1;
});

const page2 = computed(() => {
  if (response.value) {
    if (response.value.current_page === response.value.last_page) {
      return response.value.current_page;
    }
    return response.value.current_page + 1;
  }

  return 2;
});

const getLink = (page = null) => {
  const query = new URLSearchParams();

  if (params.value.sort) {
    query.set("sort", params.value.sort);
  }

  if (params.value.search) {
    query.set("q", params.value.search);
  }

  if (params.value.calorie) {
    query.set("calorie_max", params.value.calorie);
  }
  
  if (params.value.time) {
    query.set("time_max", params.value.time);
  }

  if (page) {
    query.set("page", page);
  }

  return query.toString();
};

const loadData = async (url = null) => {
  try {    
    const res = !url
      ? await fetchApi(
          `recipes?${getLink()}`,
        )
      : await fetchApi(`recipes?${String(url).includes("?") ?  url.split("?")[1] : url}`);

    recipies.value = [];
    if (res?.data && res.data.length) {
      recipies.value = res?.data;
      response.value = res;
    }
    console.log(res);
  } catch (error) {
    console.log(error.message);
  }
}

const goLink = async(page) => {
  await loadData(getLink(page))
};

const goFirst = async () => {
  await loadData(response.value.first_page_url);
};

const goLast = async () => {
  await loadData(response.value.last_page_url);
};

onBeforeMount(async () => {
  await loadData();
});
</script>
<template>
  <div>
    <div class="row g-4 mt-1">
      <div class="col-xl-3">
        <aside class="surface-card h-100">
          <div class="mb-3">
            <label class="form-label" for="sort">Сортировка</label>
            <select
              v-model="params.sort"
              @change="loadData()"
              class="form-select"
              id="sort"
            >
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
              v-model.trim="params.search"
              @blur="loadData()"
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
                v-model.number="params.calorie"
                @blur="loadData()"
                @change="loadData()"
                class="form-control"
                id="calorieMax"
                type="number"
                min="0"
              />
            </div>
            <div class="col-6 col-xl-12">
              <label class="form-label" for="timeMax">Время, до (мин)</label>
              <input
                v-model.number="params.time"
                @blur="loadData()"
                @change="loadData()"
                class="form-control"
                id="timeMax"
                type="number"
                min="1"
              />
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
            ></RecipeItem>
          </div>

          <nav class="mt-4" aria-label="Страницы">
            <ul class="pagination justify-content-center">
              <li
                @click="goFirst()"
                class="page-item"
                :class="{ disabled: response.current_page > 1 }"
              >
                <a @click.prevent="" class="page-link" href="">«</a>
              </li>
              <li
                class="page-item"
                :class="{
                  active: response.current_page === page1,
                }"
                @click="goLink(page1)"
                aria-current="page"
              >
                <span class="page-link">{{ page1 }}</span>
              </li>
              <li
                class="page-item"
                :class="{
                  active: response.current_page === page2,
                }"
                @click="goLink(page2)"
              >
                <a class="page-link" href="#">{{ page2 }}</a>
              </li>
              <li @click="goLast()" class="page-item">
                <a @click.prevent="" class="page-link" href="">»</a>
              </li>
            </ul>
            <p class="text-center small text-secondary mb-0">
              Показаны {{ response.from }}-{{ response.to }} из
              {{ response.total }}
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
