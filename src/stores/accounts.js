import { defineStore } from 'pinia'

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: []
  }),

  actions: {
    addAccount() {
      const newAccount = {
        id: Date.now(),
        labels: '',
        labelsArray: [],
        recordType: 'Локальная',
        login: '',
        password: '',
        isValid: false,
        errors: {
          login: false,
          password: false
        }
      }
      this.accounts.push(newAccount)
    },

    removeAccount(id) {
      const index = this.accounts.findIndex(account => account.id === id)
      if (index > -1) {
        this.accounts.splice(index, 1)
      }
    },

    updateAccount(id, field, value) {
      const account = this.accounts.find(acc => acc.id === id)
      if (account) {
        if (field === 'labels') {
          // Преобразуем метки в массив объектов
          const labelsArray = value ? value.split(';').map(label => ({ text: label.trim() })).filter(item => item.text) : []
          account.labelsArray = labelsArray
        }
        account[field] = value
        
        // Валидация при изменении полей
        this.validateAccount(account)
      }
    },

    validateAccount(account) {
      const errors = {
        login: false,
        password: false
      }

      // Валидация логина
      if (!account.login || account.login.trim() === '') {
        errors.login = true
      }

      // Валидация пароля только для типа "Локальная"
      if (account.recordType === 'Локальная' && (!account.password || account.password.trim() === '')) {
        errors.password = true
      }

      account.errors = errors
      account.isValid = !errors.login && !errors.password

      return account.isValid
    },

    // Сохранение в localStorage
    saveToStorage() {
      localStorage.setItem('accounts', JSON.stringify(this.accounts))
    },

    // Загрузка из localStorage
    loadFromStorage() {
      const stored = localStorage.getItem('accounts')
      if (stored) {
        this.accounts = JSON.parse(stored)
      }
    }
  }
})
