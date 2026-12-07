<template>
  <div class="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
    <!-- 背景：柔和径向底色 + 细点阵（与首页 landing 同一套视觉语言） -->
    <div class="auth-backdrop" aria-hidden="true"></div>

    <!-- Content Container -->
    <div class="relative z-10 w-full max-w-md">
      <!-- Logo/Brand -->
      <div class="mb-8 text-center">
        <!-- Custom Logo or Default Logo -->
        <template v-if="settingsLoaded">
          <div
            class="mb-4 inline-flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-dark-700 dark:bg-dark-900"
          >
            <img :src="siteLogo || '/logo.svg'" alt="Logo" class="h-full w-full object-contain" />
          </div>
          <h1 class="display-title mb-2 text-3xl text-gray-900 dark:text-white">
            {{ siteName }}
          </h1>
          <p class="text-sm text-gray-500 dark:text-dark-400">
            {{ siteSubtitle }}
          </p>
        </template>
      </div>

      <!-- Card Container -->
      <div
        class="rounded-[20px] border border-gray-200 bg-white p-8 shadow-[0_1px_2px_rgba(24,24,27,0.04)] dark:border-dark-800 dark:bg-dark-900"
      >
        <slot />
      </div>

      <!-- Footer Links -->
      <div class="mt-6 text-center text-sm">
        <slot name="footer" />
      </div>

      <!-- Copyright -->
      <div class="mt-8 text-center text-xs text-gray-400 dark:text-dark-500">
        &copy; {{ currentYear }} {{ siteName }}. All rights reserved.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAppStore } from '@/stores'
import { sanitizeUrl } from '@/utils/url'

const appStore = useAppStore()

const siteName = computed(() => appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle || 'Subscription to API Conversion Platform')
const settingsLoaded = computed(() => appStore.publicSettingsLoaded)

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
    radial-gradient(110% 70% at 50% 0%, #ffffff 0%, #f6f6f7 100%);
}

.dark .auth-backdrop {
  background: radial-gradient(110% 70% at 50% 0%, #1c1c1f 0%, #161618 100%);
}

/* 细点阵：单个 24px tile 平铺，边缘渐隐 */
.auth-backdrop::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(24, 24, 27, 0.16) 1px, transparent 1.2px);
  background-size: 24px 24px;
  -webkit-mask-image: radial-gradient(120% 80% at 50% 0%, #000 20%, transparent 80%);
  mask-image: radial-gradient(120% 80% at 50% 0%, #000 20%, transparent 80%);
  opacity: 0.7;
}

.dark .auth-backdrop::before {
  background-image: radial-gradient(circle, rgba(244, 244, 245, 0.16) 1px, transparent 1.2px);
  opacity: 0.5;
}
</style>
