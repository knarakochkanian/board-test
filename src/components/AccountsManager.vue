<template>
  <v-container class="accounts-manager">
    <AppHeader @add-account="addAccount" />

    <v-alert type="info" variant="tonal" class="mb-6 purple-hint" density="compact">
      Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
    </v-alert>

    <AccountsList
      v-if="accounts.length > 0"
      :accounts="accounts"
      :record-types="recordTypes"
      :show-password="showPassword"
      @update-account="updateAccount"
      @record-type-change="onRecordTypeChange"
      @field-blur="onFieldBlur"
      @toggle-password="togglePassword"
      @remove-account="removeAccount"
    />

    <EmptyState v-else />
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAccountsStore } from '@/stores/accounts'
import AppHeader from './AppHeader.vue'
import AccountsList from './AccountsList.vue'
import EmptyState from './EmptyState.vue'

const accountsStore = useAccountsStore()
const showPassword = ref({})

const recordTypes = ['Локальная', 'LDAP']

const accounts = computed(() => accountsStore.accounts)

const addAccount = () => {
  accountsStore.addAccount()
}

const removeAccount = (id) => {
  accountsStore.removeAccount(id)
  delete showPassword.value[id]
}

const updateAccount = (id, field, value) => {
  accountsStore.updateAccount(id, field, value)
  accountsStore.saveToStorage()
}

const onRecordTypeChange = (account) => {
  if (account.recordType === 'LDAP') {
    account.password = ''
    delete showPassword.value[account.id]
  }
  updateAccount(account.id, 'recordType', account.recordType)
}

const onFieldBlur = (account) => {
  accountsStore.validateAccount(account)
  accountsStore.saveToStorage()
}

const togglePassword = (id) => {
  showPassword.value[id] = !showPassword.value[id]
}

onMounted(() => {
  accountsStore.loadFromStorage()
})
</script>

<style scoped>
.accounts-manager {
  max-width: 1200px;
  margin: 0 auto;
}





.purple-hint {
  background-color: #F3E5F5 !important;
  border-color: #CE93D8 !important;
  color: #6A4C93 !important;
}

.purple-hint :deep(.v-alert__content) {
  color: #6A4C93 !important;
}
</style>
