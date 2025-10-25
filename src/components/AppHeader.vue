<template>
  <div class="d-flex align-center justify-space-between mb-4">
    <h1 class="text-h4 font-weight-bold">Учетные записи</h1>
    <v-btn color="primary" variant="elevated" size="large" @click="$emit('add-account')" class="add-button">
      <v-icon>mdi-plus</v-icon>
    </v-btn>
  </div>
</template>

<script setup>
defineEmits(['add-account'])
</script>

<style scoped>
.add-button {
  min-width: 48px !important;
  width: 48px !important;
  height: 48px !important;
}
</style>
