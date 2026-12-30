<template>
  <div class="card">
    <div class="border-b border-gray-100 px-5 py-4 dark:border-dark-800">
      <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-gray-900 dark:text-white">{{ t('dashboard.quickActions') }}</h2>
    </div>
    <div class="space-y-2.5 p-4">
      <button @click="router.push('/keys')" class="group flex w-full items-center gap-3.5 rounded-lg border border-transparent bg-gray-50/80 p-3.5 text-left transition-all duration-150 hover:border-gray-200 hover:bg-white dark:bg-dark-800/50 dark:hover:border-dark-700 dark:hover:bg-dark-800">
        <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white text-gray-900 ring-1 ring-gray-200 transition-transform group-hover:scale-105 dark:bg-white/10 dark:text-white dark:ring-dark-700">
          <Icon name="key" size="md" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900 dark:text-white">{{ t('dashboard.createApiKey') }}</p>
          <p class="text-xs text-gray-500 dark:text-dark-400">{{ t('dashboard.generateNewKey') }}</p>
        </div>
        <Icon
          name="chevronRight"
          size="md"
          class="text-gray-400 transition-colors group-hover:text-gray-900 dark:text-dark-500 dark:group-hover:text-white"
        />
      </button>

      <button @click="router.push('/usage')" class="group flex w-full items-center gap-3.5 rounded-lg border border-transparent bg-gray-50/80 p-3.5 text-left transition-all duration-150 hover:border-gray-200 hover:bg-white dark:bg-dark-800/50 dark:hover:border-dark-700 dark:hover:bg-dark-800">
        <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white text-gray-900 ring-1 ring-gray-200 transition-transform group-hover:scale-105 dark:bg-white/10 dark:text-white dark:ring-dark-700">
          <Icon name="chart" size="md" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900 dark:text-white">{{ t('dashboard.viewUsage') }}</p>
          <p class="text-xs text-gray-500 dark:text-dark-400">{{ t('dashboard.checkDetailedLogs') }}</p>
        </div>
        <Icon
          name="chevronRight"
          size="md"
          class="text-gray-400 transition-colors group-hover:text-gray-900 dark:text-dark-500 dark:group-hover:text-white"
        />
      </button>

      <button v-if="canUseBatchImage" @click="router.push('/batch-image')" class="group flex w-full items-center gap-3.5 rounded-lg border border-transparent bg-gray-50/80 p-3.5 text-left transition-all duration-150 hover:border-gray-200 hover:bg-white dark:bg-dark-800/50 dark:hover:border-dark-700 dark:hover:bg-dark-800">
        <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white text-gray-900 ring-1 ring-gray-200 transition-transform group-hover:scale-105 dark:bg-white/10 dark:text-white dark:ring-dark-700">
          <Icon name="sparkles" size="md" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900 dark:text-white">{{ t('dashboard.batchImageAgent') }}</p>
          <p class="text-xs text-gray-500 dark:text-dark-400">{{ t('dashboard.batchImageAgentDesc') }}</p>
        </div>
        <Icon
          name="chevronRight"
          size="md"
          class="text-gray-400 transition-colors group-hover:text-gray-900 dark:text-dark-500 dark:group-hover:text-white"
        />
      </button>

      <button @click="router.push('/redeem')" class="group flex w-full items-center gap-3.5 rounded-lg border border-transparent bg-gray-50/80 p-3.5 text-left transition-all duration-150 hover:border-gray-200 hover:bg-white dark:bg-dark-800/50 dark:hover:border-dark-700 dark:hover:bg-dark-800">
        <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white text-gray-900 ring-1 ring-gray-200 transition-transform group-hover:scale-105 dark:bg-white/10 dark:text-white dark:ring-dark-700">
          <Icon name="gift" size="md" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900 dark:text-white">{{ t('dashboard.redeemCode') }}</p>
          <p class="text-xs text-gray-500 dark:text-dark-400">{{ t('dashboard.addBalanceWithCode') }}</p>
        </div>
        <Icon
          name="chevronRight"
          size="md"
          class="text-gray-400 transition-colors group-hover:text-gray-900 dark:text-dark-500 dark:group-hover:text-white"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
import { useBatchImageAccess } from '@/composables/useBatchImageAccess'
const router = useRouter()
const { t } = useI18n()
const { canUseBatchImage, refreshBatchImageAccess } = useBatchImageAccess()

onMounted(() => {
  void refreshBatchImageAccess()
})
</script>
