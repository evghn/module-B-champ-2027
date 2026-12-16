<script setup>
import { formatCoockTime, formatTime } from "@/config";
import { useRouter } from "vue-router";

const router = useRouter();
const { item } = defineProps(["item"]);


const view = () => {
   router.push({
    name: "recipe",
    params: { id: item.id },
  });
};
</script>
<template>
  <div class="col-md-6">
    <article class="surface-card recipe-card h-100">
      <img :src="item.image_url" :alt="item.name" />
      <div class="pt-3">
        <div
          class="d-flex justify-content-between align-items-start gap-3 mb-2"
        >
          <h2 class="h4 mb-0">{{ item.name }}</h2>
        </div>
        <p class="text-secondary card-desc">
          {{ item.description }}
        </p>
        <div class="metric-list mb-3">
          <div class="metric-chip">
            <small>Ккал</small><strong>{{ item.calorie }}</strong>
          </div>
          <div class="metric-chip">
            <small>Время</small
            ><strong>{{ formatCoockTime(item.coocking_time) }}</strong>
          </div>
          <div class="metric-chip">
            <small>Дата</small
            ><strong>{{ formatTime(item.created_at) }}</strong>
          </div>
        </div>
        <a class="btn btn-outline-secondary rounded-pill" @click.prevent="view"
          >Открыть рецепт</a
        >
      </div>
    </article>
  </div>
</template>

<style></style>
