<template>
  <v-card class="accounts-list">
    <v-card-text class="pa-0">
      <div class="account-header d-flex align-center pa-4 border-b">
        <div class="labels-field text-subtitle-2 font-weight-medium text-grey-darken-1">Метки</div>
        <div class="type-field text-subtitle-2 font-weight-medium text-grey-darken-1">Тип записи</div>
        <div class="flex-grow-1 text-subtitle-2 font-weight-medium text-grey-darken-1">Логин</div>
        <div class="password-field text-subtitle-2 font-weight-medium text-grey-darken-1">Пароль</div>
        <div class="text-subtitle-2 font-weight-medium text-grey-darken-1" style="width: 70px;">Действия</div>
      </div>

      <div
        v-for="account in accounts"
        :key="account.id"
        class="account-row d-flex align-center pa-4 border-b"
      >
        <div class="labels-field mr-4">
          <v-text-field
            v-model="account.labels"
            placeholder="Значение"
            variant="outlined"
            density="compact"
            hide-details
            :maxlength="50"
            @blur="$emit('update-account', account.id, 'labels', account.labels)"
          />
        </div>

        <div class="type-field mr-4">
          <v-select
            v-model="account.recordType"
            :items="recordTypes"
            variant="outlined"
            density="compact"
            hide-details
            @update:model-value="$emit('record-type-change', account)"
          />
        </div>

        <div class="flex-grow-1 mr-4">
          <v-text-field
            v-model="account.login"
            placeholder="Значение"
            variant="outlined"
            density="compact"
            hide-details
            :maxlength="100"
            :error="account.errors.login"
            @blur="$emit('field-blur', account)"
          />
        </div>

        <div class="password-field mr-4" v-if="account.recordType === 'Локальная'">
          <v-text-field
            v-model="account.password"
            :type="showPassword[account.id] ? 'text' : 'password'"
            placeholder="Значение"
            variant="outlined"
            density="compact"
            hide-details
            :maxlength="100"
            :error="account.errors.password"
            @blur="$emit('field-blur', account)"
          >
            <template v-slot:append-inner>
              <v-icon
                :icon="showPassword[account.id] ? 'mdi-eye-off' : 'mdi-eye'"
                @click="$emit('toggle-password', account.id)"
              />
            </template>
          </v-text-field>
        </div>

        <div class="d-flex justify-center" style="width: 70px;">
          <v-btn icon="mdi-delete" variant="text" color="error" size="small" @click="$emit('remove-account', account.id)" />
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
defineProps({
  accounts: {
    type: Array,
    required: true
  },
  recordTypes: {
    type: Array,
    required: true
  },
  showPassword: {
    type: Object,
    required: true
  }
})

defineEmits([
  'update-account',
  'record-type-change',
  'field-blur',
  'toggle-password',
  'remove-account'
])
</script>

<style scoped>
.accounts-list {
  border-radius: 8px;
  overflow: hidden;
}

.account-header {
  background-color: #F3F2F7;
  border-bottom: 1px solid #D1C4E9;
}

.account-row {
  border-bottom: 1px solid #E1BEE7;
  transition: background-color 0.2s;
}

.account-row:hover {
  background-color: #F8F5FF;
}

.account-row:last-child {
  border-bottom: none;
}

.border-b {
  border-bottom: 1px solid #E1BEE7;
}

.labels-field {
  flex: 0 0 200px;
  min-width: 200px;
  max-width: 200px;
}

.type-field {
  flex: 0 0 180px;
  min-width: 180px;
  max-width: 180px;
}

.password-field {
  flex: 0 0 180px;
  min-width: 180px;
  max-width: 180px;
}
</style>
