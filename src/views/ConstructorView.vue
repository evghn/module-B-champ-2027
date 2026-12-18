<script setup>
import { fetchApi } from "@/config";
import { computed, onBeforeMount, ref, watch } from "vue";

const items = ref([]);
const selectItems = ref([]);
const recipes = ref([]);
const search = ref("");
const dragItem = ref();

const ingredients = computed(() => {
  return items.value.filter((item) =>
    item.name.toLocaleLowerCase().includes(search.value.toLocaleLowerCase())
    && !selectItems.value.some(_item => _item.id === item.id)
  );
});

const onDragStart = (item) => {
  dragItem.value = item;
};

const onDrop = (to) => {
  const item = dragItem.value
  if (!item) return

  const inSelectList = selectItems.value.some(_item => _item.id === item.id)
  if (to === "selectList") {
    if (!inSelectList) {
      selectItems.value.push(item);
    }
  } else if (inSelectList) {
      selectItems.value = selectItems.value.filter(_item => _item.id !== item.id)
  }
};

watch(
  () => selectItems.value,
  async (newVal) => {    
    if (newVal.length) {
      const query = new URLSearchParams();
      
      query.set("per_page", 1000);      
      query.set("ingredients", newVal.reduce((list, item) => { 
        list.push(item.name);
        return list
      }, []).join(","));

      const res = await fetchApi(`recipes?${query.toString()}`);
      console.log(res);
      
      if (res && res.data.length) {
        recipes.value = res.data;
        console.log(recipes.value);
        
        return
      }
    } 
    
      recipes.value = [];
    
  },
  {
    deep: true,
  }
)

onBeforeMount(async () => {
  try {
    const res = await fetchApi("ingredients");
    if (Array.isArray(res) && res.length) {
      items.value = res;
    }
  } catch (error) {
    // console.log(error);
  }
});
</script>

<template>
  <section class="hero-panel mt-4">
    <div class="kicker mb-2">Constructor</div>
    <h1 class="display-font h2 mb-3">Подбор рецептов по ингредиентам</h1>
    <p class="text-secondary mb-0">
      Перетащите ингредиенты в область выбора. Список рецептов обновится: GET
      /api/recipes?ingredients=Тыква,Чеснок
    </p>
  </section>
  <div class="row g-4 mt-1">
    <div class="col-lg-3">
      <section class="constructor-panel p-4 h-100">
        <div class="section-title">
          <h2 class="h4 mb-0">Все ингредиенты</h2>
          <span class="small text-secondary">А-Я</span>
        </div>
        <input
          v-model="search"
          class="form-control mb-3"
          type="search"
          placeholder="Найти ингредиент"
          aria-label="Найти ингредиент"
        />
        <div
          @dragover.prevent
          @drop="onDrop('list0')"
          class="dropzone-mock mb-3"
        >
          <div
            v-for="(item, key) in ingredients"
            :key
            class="ingredient-pill"
            draggable="true"
            @dragstart="onDragStart(item)"
          >
            {{ item.name }}
          </div>
        </div>
        <p class="footer-note mb-0">
          Перетаскиванием ингредиенты перемещаются в область выбора и обратно.
        </p>
      </section>
    </div>
    <div class="col-lg-3">
      <section class="constructor-panel p-4 h-100">
        <div class="section-title">
          <h2 class="h4 mb-0">Выбранные ингредиенты</h2>
        </div>
        <div
          @dragover.prevent 
          @drop="onDrop('selectList')" 
          class="dropzone-mock drag-over"
        >
          <div
            v-for="(item, key) in selectItems"
            :key
            class="ingredient-pill selected"
            draggable="true"
            @dragstart="onDragStart(item)"
          >
            {{ item.name }}
          </div>
        </div>
        <div class="mt-3 small text-secondary">
          Все найденные рецепты справа содержат каждый ингредиент из этой
          области.
        </div>
      </section>
    </div>
    <div class="col-lg-6">
      <section class="constructor-panel p-4 h-100">
        <div v-if="recipes.length" class="section-title">
          <h2 class="h4 mb-0">Совпадающие рецепты</h2>
          <span class="badge badge-soft rounded-pill">Найдено: {{ recipes.length }}</span>
        </div>
        <div v-for="(item, key) in recipes" :key class="surface-card mb-3">
          <div class="d-flex justify-content-between gap-3">
            <div>
              <h3 class="h5 mb-1">{{ item.name }}</h3>
              <p class="text-secondary small mb-2">
                {{ item.description }}
              </p>
            </div>
            <span class="badge badge-green rounded-pill align-self-start"
              >{{ item.calorie }} ккал</span
            >
          </div>
          <a
            @click.prevent="goRecipe(item.id)"
            class="btn btn-outline-secondary rounded-pill btn-sm"
            href=""
            >Открыть</a
          >
        </div>
        <div
          v-if="selectItems.length && !recipes.length"
          class="state-card text-center text-secondary"
        >
          Рецептов с выбранными ингредиентами нет
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped></style>
