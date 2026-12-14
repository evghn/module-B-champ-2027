<script setup>
const modalIsOpen = defineModel();
const isDelete = defineModel("isDelete");

const closeModal = (is_delete = false) => {
  modalIsOpen.value = false;
  isDelete.value = is_delete;
};
</script>
<template>
  <div v-if="modalIsOpen" class="modal-backdrop show"></div>
  <div
    v-if="modalIsOpen"
    class="modal fade show"
    id="deleteModal"
    tabindex="-1"
    aria-labelledby="deleteModalLabel"
    aria-hidden="true"
    style="display: block"
    role="dialog"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content p-2">
        <div class="modal-body">
          <h3 class="h4 mb-3" id="deleteModalLabel">Удалить рецепт?</h3>
          <p class="text-secondary">
            После удаления рецепт исчезнет из общего списка и из раздела «Мои
            рецепты». Действие необратимо.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <button
              class="btn btn-danger rounded-pill px-4"
              type="button"
              @click="closeModal(true)"
            >
              Да, удалить
            </button>
            <button
              class="btn btn-outline-secondary rounded-pill px-4"
              type="button"
              @click="closeModal"
            >
              Отмена
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>
