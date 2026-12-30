<template>
  <div class="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
    <!-- 背景：柔和径向底色 + 细点阵（与首页 landing 同一套视觉语言） -->
    <div class="auth-backdrop" aria-hidden="true"></div>

    <!-- Content Container -->
    <div class="relative z-10 w-full max-w-[420px]">
      <!-- Logo/Brand -->
      <div class="mb-7 text-center">
        <!-- Custom Logo or Default Logo -->
        <template v-if="settingsLoaded">
          <div
            class="mb-4 inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.04),0_8px_20px_-12px_rgba(9,9,11,0.18)] dark:border-dark-700 dark:bg-dark-900"
          >
            <img :src="siteLogo || '/logo.svg'" alt="Logo" class="h-full w-full object-contain" />
          </div>
          <h1 class="display-title text-[28px] font-semibold text-gray-900 dark:text-white">
            {{ siteName }}
          </h1>
          <p v-if="showSubtitle" class="mt-1.5 text-[13px] text-gray-500 dark:text-dark-400">
            {{ siteSubtitle }}
          </p>
        </template>
      </div>

      <!-- Card Container -->
      <div
        class="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_16px_40px_-24px_rgba(9,9,11,0.16)] dark:border-dark-700 dark:bg-dark-900 sm:p-8"
      >
        <slot />
      </div>

      <!-- Footer Links -->
      <div class="mt-6 text-center text-sm">
        <slot name="footer" />
      </div>

      <!-- Copyright -->
      <div class="mt-7 text-center text-xs text-gray-400 dark:text-dark-500">
        &copy; {{ currentYear }} {{ siteName }}. All rights reserved.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores'
import { sanitizeUrl } from '@/utils/url'

const appStore = useAppStore()
const { t } = useI18n()

const siteName = computed(() => appStore.siteName || 'zCodex')
const siteLogo = computed(() => sanitizeUrl(appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle?.trim() || 'AI API Gateway')
const settingsLoaded = computed(() => appStore.publicSettingsLoaded)
// 后台站点副标题常被设为“欢迎回来”一类问候语，与登录/注册卡片标题重复时不再展示
const showSubtitle = computed(() => {
  const subtitle = siteSubtitle.value
  if (!subtitle) return false
  const generic = [t('auth.welcomeBack'), '欢迎回来', 'Welcome back', 'AI API Gateway']
  return !generic.includes(subtitle)
})

const currentYear = computed(() => new Date().getFullYear())

onMounted(() => {
  appStore.fetchPublicSettings()
})
</script>

<style scoped>
.auth-backdrop {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(110% 70% at 50% 0%, #ffffff 0%, #f5f5f6 100%);
}

.dark .auth-backdrop {
  background: radial-gradient(110% 70% at 50% 0%, #131315 0%, #0b0b0d 100%);
}

/* 细点阵：单个 24px tile 平铺，边缘渐隐 */
.auth-backdrop::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(16, 16, 18, 0.14) 1px, transparent 1.2px);
  background-size: 24px 24px;
  -webkit-mask-image: radial-gradient(120% 80% at 50% 0%, #000 20%, transparent 80%);
  mask-image: radial-gradient(120% 80% at 50% 0%, #000 20%, transparent 80%);
  opacity: 0.65;
}

.dark .auth-backdrop::before {
  background-image: radial-gradient(circle, rgba(244, 244, 245, 0.14) 1px, transparent 1.2px);
  opacity: 0.45;
}
</style>
