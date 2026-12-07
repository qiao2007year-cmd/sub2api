<template>
  <!-- Custom Home Content: Full Page Mode -->
  <div v-if="hasHomeContent" class="min-h-screen">
    <!-- iframe mode -->
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <!-- HTML mode - SECURITY: homeContent is admin-only setting, XSS risk is acceptable -->
    <div v-else v-html="homeContent"></div>
  </div>

  <!-- Compact Home Page -->
  <div
    v-else-if="compactHomeEnabled"
    data-testid="compact-home"
    class="flex min-h-screen flex-col bg-gray-50 text-gray-900 dark:bg-dark-950 dark:text-white"
  >
    <header class="border-b border-gray-200 px-4 py-4 sm:px-6 dark:border-dark-800">
      <nav class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <img
            :src="siteLogo || '/logo.svg'"
            alt="Logo"
            class="h-9 w-9 shrink-0 rounded-lg object-contain"
          />
          <span class="min-w-0 truncate text-base font-semibold">{{ siteName }}</span>
        </div>
        <div class="flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2">
          <LocaleSwitcher />
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="t('home.viewDocs')"
          >
            <Icon name="book" size="md" />
          </a>
          <router-link
            v-if="showModelPlazaEntry"
            to="/model-plaza"
            class="flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-800 dark:hover:text-white"
            :title="t('nav.modelPlaza')"
          >
            <Icon name="grid" size="md" />
            <span class="hidden sm:inline">{{ t('nav.modelPlaza') }}</span>
          </router-link>
          <router-link
            v-if="publicTransitEnabled"
            to="/public/transit"
            class="flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-800 dark:hover:text-white"
            :title="t('publicTransit.nav')"
          >
            <span class="hidden sm:inline">{{ t('publicTransit.nav') }}</span>
          </router-link>
          <button
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {{ isAuthenticated ? t('home.dashboard') : t('home.login') }}
          </router-link>
        </div>
      </nav>
    </header>

    <main class="flex min-w-0 flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div class="min-w-0 max-w-2xl text-center">
        <img
          :src="siteLogo || '/logo.svg'"
          alt="Logo"
          class="mx-auto mb-6 h-20 w-20 rounded-2xl object-contain"
        />
        <h1 class="[overflow-wrap:anywhere] text-3xl font-bold md:text-4xl">{{ siteName }}</h1>
        <p class="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-base text-gray-600 dark:text-dark-300">{{ siteSubtitle }}</p>
        <router-link
          :to="isAuthenticated ? dashboardPath : '/login'"
          class="mt-8 inline-flex min-h-10 items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          {{ isAuthenticated ? t('home.goToDashboard') : t('home.login') }}
        </router-link>
      </div>
    </main>

    <footer class="min-w-0 border-t border-gray-200 px-4 py-5 text-center text-sm text-gray-500 [overflow-wrap:anywhere] sm:px-6 dark:border-dark-800 dark:text-dark-400">
      &copy; {{ currentYear }} {{ siteName }}
    </footer>
  </div>

  <!-- Landing Home: 黑白极简产品首页 -->
  <div v-else id="top" ref="rootEl" data-testid="landing-home" class="landing-home min-h-screen">
    <header class="landing-header">
      <div class="landing-container relative flex h-20 items-center justify-between gap-4">
        <router-link to="/home" class="flex min-w-0 items-center gap-2.5">
          <img
            :src="siteLogo || '/logo.svg'"
            alt=""
            width="32"
            height="32"
            class="h-8 w-8 shrink-0 rounded-lg object-contain"
          />
          <span class="truncate text-[15px] font-semibold tracking-wide">{{ siteName }}</span>
        </router-link>

        <nav
          class="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 lg:flex"
          :aria-label="t('home.landing.navHome')"
        >
          <a href="#top" class="landing-nav-link">{{ t('home.landing.navHome') }}</a>
          <router-link
            v-if="showModelPlazaEntry"
            to="/model-plaza"
            class="landing-nav-link"
          >{{ t('nav.modelPlaza') }}</router-link>
          <router-link
            v-if="publicTransitEnabled"
            to="/public/transit"
            class="landing-nav-link"
          >{{ t('publicTransit.nav') }}</router-link>
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="landing-nav-link"
          >{{ t('home.docs') }}</a>
        </nav>

        <div class="flex shrink-0 items-center gap-1.5">
          <LocaleSwitcher />
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="landing-icon-btn"
            :title="t('home.viewDocs')"
          >
            <Icon name="book" size="md" />
          </a>
          <button
            type="button"
            class="landing-icon-btn"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            :aria-label="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>
          <button
            type="button"
            data-testid="mobile-menu-toggle"
            class="landing-icon-btn landing-menu-btn"
            :aria-label="mobileMenuOpen ? t('home.landing.menuClose') : t('home.landing.menuOpen')"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <Icon :name="mobileMenuOpen ? 'x' : 'menu'" size="md" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="landing-login ml-1 inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-4 text-sm font-medium"
          >
            {{ isAuthenticated ? t('home.dashboard') : t('home.login') }}
          </router-link>
        </div>
      </div>

      <div v-if="mobileMenuOpen" data-testid="mobile-menu" class="landing-mobile-menu lg:hidden">
        <nav class="landing-container grid gap-1 py-4">
          <a href="#top" class="landing-mobile-link" @click="mobileMenuOpen = false">{{ t('home.landing.navHome') }}</a>
          <router-link
            v-if="showModelPlazaEntry"
            to="/model-plaza"
            class="landing-mobile-link"
            @click="mobileMenuOpen = false"
          >{{ t('nav.modelPlaza') }}</router-link>
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="landing-mobile-link"
            @click="mobileMenuOpen = false"
          >{{ t('home.docs') }}</a>
          <router-link
            v-if="publicTransitEnabled"
            to="/public/transit"
            class="landing-mobile-link"
            @click="mobileMenuOpen = false"
          >{{ t('publicTransit.nav') }}</router-link>
        </nav>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section class="landing-hero" aria-labelledby="landing-hero-title">
        <div class="landing-texture landing-texture--hero" aria-hidden="true"></div>
        <div class="landing-hero-content landing-container">
          <h1 id="landing-hero-title" class="landing-hero-title">
            <strong>{{ t('home.landing.heroTitle') }}</strong>
          </h1>
          <div class="landing-actions">
            <router-link
              :to="isAuthenticated ? dashboardPath : '/login'"
              class="landing-btn landing-btn-primary"
            >
              {{ isAuthenticated ? t('home.goToDashboard') : t('home.getStarted') }}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>
            <a
              v-if="docUrl"
              :href="docUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="landing-btn landing-btn-secondary"
            >{{ t('home.landing.heroSecondaryCta') }}</a>
            <router-link
              v-else-if="showModelPlazaEntry"
              to="/model-plaza"
              class="landing-btn landing-btn-secondary"
            >{{ t('home.landing.modelsCta') }}</router-link>
          </div>
        </div>
      </section>

      <!-- Advantages -->
      <section class="landing-section landing-reveal">
        <div class="landing-container">
          <header class="landing-section-heading">
            <h2 class="landing-heading">{{ t('home.landing.advantagesTitle') }}</h2>
          </header>

          <div class="landing-advantages-grid">
            <article
              v-for="feature in featureCards"
              :key="feature.title"
              class="landing-card landing-feature-card"
            >
              <Icon :name="feature.icon" size="lg" />
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </article>
          </div>

          <div class="landing-section-action">
            <router-link
              :to="isAuthenticated ? dashboardPath : '/login'"
              class="landing-btn landing-btn-secondary landing-btn-sm"
            >
              {{ isAuthenticated ? t('home.goToDashboard') : t('home.getStarted') }}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Quickstart -->
      <section id="quickstart" class="landing-section landing-reveal">
        <div class="landing-container">
          <header class="landing-section-heading">
            <h2 class="landing-heading">{{ t('home.landing.quickstartTitle') }}</h2>
          </header>

          <div class="landing-quickstart-grid">
            <ol class="landing-steps">
              <li v-for="(step, index) in quickstartSteps" :key="step.title">
                <span class="landing-step-index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
                <div>
                  <h3>{{ step.title }}</h3>
                  <p>{{ step.description }}</p>
                </div>
              </li>
            </ol>

            <div class="landing-protocol landing-quickstart-code">
              <div class="landing-protocol-toolbar">
                <div class="landing-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <button type="button" class="landing-copy-btn" @click="copyQuickstart">
                  {{ copied ? t('home.landing.quickstartCopied') : t('home.landing.quickstartCopy') }}
                </button>
              </div>
              <div class="landing-code">
                <p class="landing-code-label">cURL</p>
                <pre><code>{{ quickstartCurl }}</code></pre>
              </div>
              <div class="landing-protocol-footer">
                <span>{{ t('home.landing.quickstartNote') }}</span>
              </div>
            </div>
          </div>

          <div class="landing-section-action">
            <router-link
              :to="isAuthenticated ? '/keys' : '/login'"
              class="landing-btn landing-btn-secondary landing-btn-sm"
            >
              {{ t('home.landing.getApiKey') }}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Models -->
      <section id="models" class="landing-section landing-reveal">
        <div class="landing-container">
          <header class="landing-section-heading">
            <h2 class="landing-heading">{{ t('home.landing.modelsTitle') }}</h2>
          </header>

          <div class="landing-model-grid">
            <article
              v-for="model in landingModels"
              :key="model.platform"
              class="landing-card landing-model-card"
            >
              <div class="landing-model-top">
                <span class="landing-model-avatar">
                  <PlatformIcon :platform="model.platform" size="sm" />
                </span>
                <span class="landing-badge">{{ t('home.landing.modelSeries') }}</span>
              </div>
              <h3>{{ model.name }}</h3>
              <p class="landing-description">{{ t('home.landing.modelDesc') }}</p>
              <div class="landing-model-tags">
                <span>{{ t('home.landing.modelTagChat') }}</span>
                <span>{{ t('home.landing.modelTagText') }}</span>
              </div>
              <div class="landing-model-status">
                <span><i aria-hidden="true"></i>{{ t('home.landing.modelDemo') }}</span>
                <span>{{ t('home.landing.modelSpeed') }}<strong>—</strong></span>
              </div>
            </article>
          </div>

          <div class="landing-section-action">
            <router-link
              v-if="showModelPlazaEntry"
              to="/model-plaza"
              class="landing-btn landing-btn-secondary landing-btn-sm"
            >
              {{ t('home.landing.modelsCta') }}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Pricing -->
      <section id="pricing" class="landing-section landing-reveal">
        <div class="landing-container">
          <header class="landing-section-heading">
            <h2 class="landing-heading">{{ t('home.landing.pricingTitle') }}</h2>
          </header>

          <div class="landing-pricing-grid">
            <article
              v-for="point in pricingPoints"
              :key="point.title"
              class="landing-card landing-pricing-card"
            >
              <h3>{{ point.title }}</h3>
              <p>{{ point.description }}</p>
            </article>
          </div>

          <div class="landing-section-action">
            <router-link
              v-if="showModelPlazaEntry"
              to="/model-plaza"
              class="landing-btn landing-btn-secondary landing-btn-sm"
            >
              {{ t('home.landing.pricingCta') }}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Introduction -->
      <section id="gateway" class="landing-section landing-reveal">
        <div class="landing-container">
          <header class="landing-section-heading">
            <h2 class="landing-heading">{{ t('home.landing.introTitle') }}</h2>
          </header>

          <div class="landing-intro-grid">
            <div class="landing-intro-side">
              <ul class="landing-checklist">
                <li v-for="point in introPoints" :key="point">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span>{{ point }}</span>
                </li>
              </ul>

              <div class="landing-client-support">
                <h3>{{ t('home.landing.clientSupport') }}</h3>
                <div class="landing-badges">
                  <span>Cherry Studio</span>
                  <span>CC Switch</span>
                  <span>LobeChat</span>
                  <span>OpenWebUI</span>
                  <a
                    v-if="docUrl"
                    :href="docUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                  >{{ t('home.landing.clientMore') }}</a>
                  <span v-else>{{ t('home.landing.clientMore') }}</span>
                </div>
              </div>
            </div>

            <div class="landing-protocol landing-sdk-panel">
              <div class="landing-protocol-toolbar">
                <div class="landing-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <div class="landing-tabs" role="tablist" :aria-label="t('home.landing.protocolTabsLabel')">
                  <button
                    v-for="(example, index) in sdkExamples"
                    :id="`protocol-tab-${example.id}`"
                    :key="example.id"
                    :data-testid="`protocol-tab-${example.id}`"
                    type="button"
                    role="tab"
                    class="landing-tab"
                    :aria-selected="activeSdkId === example.id"
                    :aria-controls="`protocol-panel-${example.id}`"
                    :tabindex="activeSdkId === example.id ? 0 : -1"
                    @click="activeSdkId = example.id"
                    @keydown="moveProtocolFocus($event, index)"
                  >{{ example.label }}</button>
                </div>
              </div>

              <div
                :id="`protocol-panel-${activeSdk.id}`"
                :key="activeSdk.id"
                data-testid="protocol-panel"
                class="landing-protocol-panel"
                role="tabpanel"
                :aria-labelledby="`protocol-tab-${activeSdk.id}`"
              >
                <div class="landing-endpoint">
                  <span>POST</span>
                  <code>{{ activeSdk.endpoint }}</code>
                  <span class="landing-status">200 OK</span>
                </div>

                <div class="landing-code landing-sdk">
                  <div class="landing-sdk-head">
                    <p class="landing-code-label">{{ t('home.landing.sdkLabel') }}</p>
                    <span class="landing-sdk-name">{{ activeSdk.sdk }}</span>
                  </div>
                  <pre class="landing-sdk-pre"><code><span
                    v-for="(line, index) in activeSdkLines"
                    :key="index"
                    :class="['landing-sdk-line', `is-${line.kind}`]"
                  >{{ line.display }}</span></code></pre>
                </div>
              </div>

              <div class="landing-protocol-footer">
                <span>{{ t('home.landing.sdkFooterLeft') }}</span>
                <span>{{ t('home.landing.sdkFooterRight') }}</span>
              </div>
            </div>
          </div>

          <div class="landing-section-action">
            <router-link
              :to="isAuthenticated ? '/keys' : '/login'"
              class="landing-btn landing-btn-secondary landing-btn-sm"
            >
              {{ t('home.landing.getApiKey') }}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </router-link>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="landing-cta landing-reveal">
        <div class="landing-texture landing-texture--soft" aria-hidden="true"></div>
        <div class="landing-cta-content landing-container">
          <h2 class="landing-heading">{{ t('home.landing.ctaTitle') }}</h2>
          <p class="landing-cta-small">{{ t('home.landing.ctaSmall') }}</p>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="landing-btn landing-btn-primary"
          >
            {{ isAuthenticated ? t('home.goToDashboard') : t('home.getStarted') }}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </router-link>
        </div>
      </section>
    </main>

    <footer class="landing-footer">
      <div class="landing-container">
        <div class="landing-footer-inner">
          <span>&copy; {{ currentYear }} {{ siteName }}. {{ t('home.footer.allRightsReserved') }}</span>
          <div class="flex flex-wrap items-center gap-4">
            <a
              v-if="docUrl"
              :href="docUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="landing-footer-link"
            >{{ t('home.docs') }}</a>
            <router-link :to="dashboardPath" class="landing-footer-link">{{ t('home.landing.navConsole') }}</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import Icon from '@/components/icons/Icon.vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import { sanitizeUrl } from '@/utils/url'
import { FeatureFlags, isFeatureFlagEnabled } from '@/utils/featureFlags'

const { t } = useI18n()

const authStore = useAuthStore()
const appStore = useAppStore()

// Site settings - directly from appStore (already initialized from injected config)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle || 'AI API Gateway Platform')
const docUrl = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.doc_url || appStore.docUrl || ''))
const homeContent = computed(() => appStore.cachedPublicSettings?.home_content || '')
const hasHomeContent = computed(() => homeContent.value.trim().length > 0)
const compactHomeEnabled = computed(() => appStore.cachedPublicSettings?.compact_home_enabled === true)
const modelPlazaEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.modelPlaza))
const publicTransitEnabled = computed(() =>
  appStore.cachedPublicSettings?.public_transit_enabled === true &&
  appStore.cachedPublicSettings?.public_transit_page_enabled === true
)

// Check if homeContent is a URL (for iframe display)
const isHomeContentUrl = computed(() => {
  const content = homeContent.value.trim()
  return content.startsWith('http://') || content.startsWith('https://')
})

// Theme
const isDark = ref(document.documentElement.classList.contains('dark'))

// Auth state
const isAuthenticated = computed(() => authStore.isAuthenticated)
const modelPlazaRequiresAuth = computed(
  () => appStore.cachedPublicSettings?.model_plaza_require_auth === true,
)
const showModelPlazaEntry = computed(
  () => modelPlazaEnabled.value && (isAuthenticated.value || !modelPlazaRequiresAuth.value),
)
const isAdmin = computed(() => authStore.isAdmin)
const dashboardPath = computed(() => isAdmin.value ? '/admin/dashboard' : '/dashboard')

// Current year for footer
const currentYear = computed(() => new Date().getFullYear())

// ==================== Landing: navigation ====================
const mobileMenuOpen = ref(false)

// ==================== Landing: content ====================
interface SdkLine {
  kind: 'ctx' | 'minus' | 'plus'
  text: string
}

interface SdkExampleDef {
  id: string
  label: string
  endpoint: string
  sdk: string
  /** Line factory so the configurable API base URL is injected at render time. */
  lines: (base: string) => SdkLine[]
}

// Quickstart snippet and the intro SDK diff share the configured API base URL so copied code works as-is.
const apiBaseUrl = computed(() => {
  const configured = (appStore.cachedPublicSettings?.api_base_url || appStore.apiBaseUrl || '').trim()
  return (configured || window.location.origin).replace(/\/+$/, '')
})

// The base URL is the only line that changes — every SDK call below stays byte-identical to the official example.
const sdkExampleDefs: SdkExampleDef[] = [
  {
    id: 'chat',
    label: 'Chat',
    endpoint: '/v1/chat/completions',
    sdk: 'openai · Python',
    lines: (base) => [
      { kind: 'ctx', text: 'from openai import OpenAI' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'client = OpenAI(' },
      { kind: 'minus', text: '    base_url="https://api.openai.com/v1",' },
      { kind: 'plus', text: `    base_url="${base}/v1",` },
      { kind: 'ctx', text: '    api_key=os.environ["OPENAI_API_KEY"],' },
      { kind: 'ctx', text: ')' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'resp = client.chat.completions.create(**{' },
      { kind: 'ctx', text: '    "model": "gpt-4.1",' },
      { kind: 'ctx', text: '    "messages": [{"role": "user", "content": "Hello!"}],' },
      { kind: 'ctx', text: '})' }
    ]
  },
  {
    id: 'responses',
    label: 'Responses',
    endpoint: '/v1/responses',
    sdk: 'openai · Python',
    lines: (base) => [
      { kind: 'ctx', text: 'from openai import OpenAI' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'client = OpenAI(' },
      { kind: 'minus', text: '    base_url="https://api.openai.com/v1",' },
      { kind: 'plus', text: `    base_url="${base}/v1",` },
      { kind: 'ctx', text: '    api_key=os.environ["OPENAI_API_KEY"],' },
      { kind: 'ctx', text: ')' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'body = {"model": "gpt-4.1", "input": "Hello!"}' },
      { kind: 'ctx', text: 'resp = client.responses.create(**body)' }
    ]
  },
  {
    id: 'claude',
    label: 'Claude',
    endpoint: '/v1/messages',
    sdk: '@anthropic-ai/sdk · TypeScript',
    lines: (base) => [
      { kind: 'ctx', text: 'import Anthropic from "@anthropic-ai/sdk";' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'const client = new Anthropic({' },
      { kind: 'minus', text: '  baseURL: "https://api.anthropic.com",' },
      { kind: 'plus', text: `  baseURL: "${base}",` },
      { kind: 'ctx', text: '  apiKey: process.env.ANTHROPIC_API_KEY,' },
      { kind: 'ctx', text: '});' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'const msg = await client.messages.create({' },
      { kind: 'ctx', text: '  model: "claude-sonnet-4-20250514",' },
      { kind: 'ctx', text: '  max_tokens: 256,' },
      { kind: 'ctx', text: '  messages: [{ role: "user", content: "Hello!" }],' },
      { kind: 'ctx', text: '});' }
    ]
  },
  {
    id: 'gemini',
    label: 'Gemini',
    endpoint: '/v1beta/models/gemini-2.5-flash:generateContent',
    sdk: 'google-genai · Python',
    lines: (base) => [
      { kind: 'ctx', text: 'from google import genai' },
      { kind: 'ctx', text: 'from google.genai import types' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'client = genai.Client(' },
      { kind: 'ctx', text: '    api_key=os.environ["GEMINI_API_KEY"],' },
      { kind: 'minus', text: '    http_options=types.HttpOptions(base_url="https://generativelanguage.googleapis.com"),' },
      { kind: 'plus', text: `    http_options=types.HttpOptions(base_url="${base}"),` },
      { kind: 'ctx', text: ')' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: 'resp = client.models.generate_content(' },
      { kind: 'ctx', text: '    model="gemini-2.5-flash",' },
      { kind: 'ctx', text: '    contents="Hello!",' },
      { kind: 'ctx', text: ')' }
    ]
  }
]

const activeSdkId = ref(sdkExampleDefs[0].id)
const sdkExamples = computed(() =>
  sdkExampleDefs.map((def) => ({ ...def, lines: def.lines(apiBaseUrl.value) }))
)
const activeSdk = computed(
  () => sdkExamples.value.find((example) => example.id === activeSdkId.value) ?? sdkExamples.value[0]
)
// Marker column is built here so the template stays a single mustache per line (no stray whitespace in <pre>).
const activeSdkLines = computed(() =>
  activeSdk.value.lines.map((line) => ({
    kind: line.kind,
    display: `${line.kind === 'minus' ? '−' : line.kind === 'plus' ? '+' : ' '} ${line.text}`
  }))
)

function moveProtocolFocus(event: KeyboardEvent, index: number) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  const direction = event.key === 'ArrowRight' ? 1 : -1
  const examples = sdkExamples.value
  const nextIndex = (index + direction + examples.length) % examples.length
  activeSdkId.value = examples[nextIndex].id
  const tabs = (event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLElement>('[role="tab"]')
  tabs?.[nextIndex]?.focus()
}

const introPoints = computed(() => [
  t('home.landing.introPoint1'),
  t('home.landing.introPoint2'),
  t('home.landing.introPoint3')
])

// ==================== Landing: quickstart + pricing ====================
const quickstartSteps = computed(() => [
  { title: t('home.landing.quickstartStep1Title'), description: t('home.landing.quickstartStep1Description') },
  { title: t('home.landing.quickstartStep2Title'), description: t('home.landing.quickstartStep2Description') },
  { title: t('home.landing.quickstartStep3Title'), description: t('home.landing.quickstartStep3Description') }
])

const pricingPoints = computed(() => [
  { title: t('home.landing.pricingPoint1Title'), description: t('home.landing.pricingPoint1Description') },
  { title: t('home.landing.pricingPoint2Title'), description: t('home.landing.pricingPoint2Description') },
  { title: t('home.landing.pricingPoint3Title'), description: t('home.landing.pricingPoint3Description') }
])

const quickstartCurl = computed(() => `curl ${apiBaseUrl.value}/v1/chat/completions \\
  -H "Authorization: Bearer $ZCODEX_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4.1",
    "messages": [{ "role": "user", "content": "Hello!" }]
  }'`)

const copied = ref(false)
let copyTimer: number | undefined

async function copyQuickstart() {
  try {
    await navigator.clipboard.writeText(quickstartCurl.value)
  } catch {
    return
  }
  copied.value = true
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copied.value = false
  }, 1600)
}

type FeatureIcon = 'grid' | 'shield' | 'chart' | 'bolt'

const featureCards = computed<Array<{ icon: FeatureIcon; title: string; description: string }>>(() => [
  {
    icon: 'grid',
    title: t('home.landing.features.unified.title'),
    description: t('home.landing.features.unified.description')
  },
  {
    icon: 'shield',
    title: t('home.landing.features.stable.title'),
    description: t('home.landing.features.stable.description')
  },
  {
    icon: 'chart',
    title: t('home.landing.features.billing.title'),
    description: t('home.landing.features.billing.description')
  },
  {
    icon: 'bolt',
    title: t('home.landing.features.migration.title'),
    description: t('home.landing.features.migration.description')
  }
])

const landingModels = [
  { platform: 'openai', name: 'GPT' },
  { platform: 'anthropic', name: 'Claude' },
  { platform: 'gemini', name: 'Gemini' }
]

// ==================== Landing: wheel paging ====================
// One wheel gesture advances exactly one screen, so the page reads like slides.
const PAGE_OFFSET = 80

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Let inner scrollers (the code blocks) keep native scrolling.
function isScrollableTarget(target: EventTarget | null): boolean {
  let node = target as HTMLElement | null
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node)
    if ((style.overflowY === 'auto' || style.overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
      return true
    }
    node = node.parentElement
  }
  return false
}

interface PageStop {
  top: number
  height: number
}

function pageStops(): PageStop[] {
  const nodes = document.querySelectorAll<HTMLElement>('.landing-hero, .landing-section, .landing-cta')
  return Array.from(nodes).map((node) => ({
    top: Math.max(0, node.getBoundingClientRect().top + window.scrollY - PAGE_OFFSET),
    height: node.offsetHeight
  }))
}

function scrollByPage(direction: 1 | -1) {
  const y = window.scrollY
  const step = window.innerHeight - PAGE_OFFSET
  const stops = pageStops()
  const index = stops.reduce((found, stop, i) => (stop.top <= y + 8 ? i : found), 0)
  const current = stops[index]
  // Only a section taller than one screen needs splitting into several steps;
  // everything else lands exactly on the next boundary (no half-section slivers).
  const fits = !current || current.height <= step + 8

  const target = (() => {
    if (direction > 0) {
      const next = stops[index + 1]
      // The last step goes all the way to the bottom, so the closing screen is never half-scrolled.
      if (!next) return document.documentElement.scrollHeight
      return fits ? next.top : Math.min(next.top, y + step)
    }
    const previous = stops[index - 1]
    if (!previous) return 0
    return fits ? previous.top : Math.max(previous.top, y - step)
  })()
  // Already there (within a few pixels) — do not nudge the page for nothing.
  if (Math.abs(target - y) < 24) return

  window.scrollTo({ top: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

let wheelDelta = 0
let wheelTimer: number | undefined

function handleLandingWheel(event: WheelEvent) {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
  if (isScrollableTarget(event.target)) return

  event.preventDefault()
  wheelDelta += event.deltaY

  window.clearTimeout(wheelTimer)
  wheelTimer = window.setTimeout(() => {
    const delta = wheelDelta
    wheelDelta = 0
    if (Math.abs(delta) < 6) return
    scrollByPage(delta > 0 ? 1 : -1)
  }, 70)
}

// ==================== Landing: scroll reveal ====================
const rootEl = ref<HTMLElement | null>(null)
let revealObserver: IntersectionObserver | null = null

function setupScrollReveal() {
  const targets = rootEl.value?.querySelectorAll<HTMLElement>('.landing-reveal') ?? []
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reducedMotion || typeof IntersectionObserver === 'undefined') {
    targets.forEach((target) => target.classList.add('is-revealed'))
    return
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-revealed')
      revealObserver?.unobserve(entry.target)
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

  targets.forEach((target) => revealObserver?.observe(target))
}

// Toggle theme
function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme')
  if (
    savedTheme === 'dark' ||
    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
}

onMounted(() => {
  initTheme()

  // Check auth state
  authStore.checkAuth()

  // Ensure public settings are loaded (will use cache if already loaded from injected config)
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }

  // Scroll reveal for the landing sections
  setupScrollReveal()

  // Full-screen paging only applies to the landing page, never to the compact/legacy modes.
  if (!hasHomeContent.value && !compactHomeEnabled.value) {
    window.addEventListener('wheel', handleLandingWheel, { passive: false })
  }
})

onUnmounted(() => {
  revealObserver?.disconnect()
  revealObserver = null
  window.clearTimeout(copyTimer)
  window.clearTimeout(wheelTimer)
  window.removeEventListener('wheel', handleLandingWheel)
})
</script>

<style scoped>
.landing-home {
  --landing-bg: #ffffff;
  --landing-soft: #f6f6f7;
  --landing-ink: #18181b;
  --landing-muted: #55555d;
  --landing-line: #e4e4e7;
  --landing-line-strong: #d4d4d8;
  --tex-dot: rgba(24, 24, 27, 0.16);
  background: var(--landing-bg);
  color: var(--landing-ink);
  font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

:global(.dark .landing-home) {
  --landing-bg: #0c0c0e;
  --landing-soft: #141416;
  --landing-ink: #f4f4f5;
  --landing-muted: #a1a1aa;
  --landing-line: #27272a;
  --landing-line-strong: #3f3f46;
  --tex-dot: rgba(244, 244, 245, 0.17);
}

.landing-container {
  width: min(1200px, 100% - 48px);
  margin-inline: auto;
}

.landing-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--landing-bg);
  border-bottom: 1px solid var(--landing-line);
}

.landing-nav-link {
  font-size: 14px;
  font-weight: 550;
  color: var(--landing-muted);
  text-decoration: none;
  transition: color 0.15s ease;
}

.landing-nav-link:hover {
  color: var(--landing-ink);
  text-decoration: underline;
  text-underline-offset: 6px;
}

.landing-icon-btn {
  display: inline-flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: var(--landing-muted);
  transition: background 0.15s ease, color 0.15s ease;
}

.landing-icon-btn:hover {
  background: var(--landing-soft);
  color: var(--landing-ink);
}

.landing-menu-btn {
  display: none;
}

@media (max-width: 1023px) {
  .landing-menu-btn {
    display: inline-flex;
  }
}

.landing-login {
  background: var(--landing-ink);
  color: var(--landing-bg);
  text-decoration: none;
  transition: opacity 0.15s ease;
}

.landing-login:hover {
  opacity: 0.85;
}

.landing-mobile-menu {
  border-top: 1px solid var(--landing-line);
  background: var(--landing-bg);
  animation: menu-in 0.18s ease;
}

@keyframes menu-in {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.landing-mobile-link {
  display: block;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--landing-muted);
  text-decoration: none;
}

.landing-mobile-link:hover {
  background: var(--landing-soft);
  color: var(--landing-ink);
}

/* ---------- Hero ---------- */

.landing-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Header is 5rem tall and sticky, so the hero fills exactly the rest of the first screen. */
  min-height: calc(100vh - 5rem);
  min-height: calc(100svh - 5rem);
  /* Extra bottom room lifts the block slightly above the optical centre. */
  padding-bottom: 112px;
  background: radial-gradient(110% 78% at 50% 0%, var(--landing-bg) 0%, var(--landing-soft) 100%);
}

.landing-hero-content {
  position: relative;
  z-index: 1;
  padding-block: 56px;
  text-align: center;
}

.landing-hero-title {
  margin: 0;
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.landing-hero-title strong {
  display: block;
  font-size: clamp(48px, 6.2vw, 104px);
  font-weight: 700;
  line-height: 1.14;
  letter-spacing: -0.01em;
}

.landing-description {
  color: var(--landing-muted);
  font-size: 16px;
  line-height: 1.9;
  text-wrap: pretty;
}

.landing-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 84px;
}

/* Hero CTAs carry the first screen, so they get a slightly larger target than section CTAs. */
.landing-hero .landing-btn {
  min-height: 54px;
  border-radius: 14px;
  padding: 14px 28px;
  font-size: 15px;
}

.landing-btn {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid transparent;
  border-radius: 12px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 550;
  text-decoration: none;
  transition: background 0.15s ease, opacity 0.15s ease, transform 0.15s ease;
}

.landing-btn:active {
  transform: translateY(1px);
}

.landing-btn-primary {
  background: var(--landing-ink);
  color: var(--landing-bg);
}

.landing-btn-primary:hover {
  opacity: 0.85;
}

.landing-btn-secondary {
  background: var(--landing-bg);
  border-color: var(--landing-line);
  color: var(--landing-ink);
}

.landing-btn-secondary:hover {
  background: var(--landing-soft);
}

.landing-btn-sm {
  min-height: 40px;
  padding: 8px 16px;
  font-size: 13px;
}

/* ---------- Texture (pure CSS, no images) ---------- */

.landing-texture {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

/* 细点阵：单个 24px tile 平铺，边缘渐隐，稳定且没有摩尔纹 */
.landing-texture::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--tex-dot) 1px, transparent 1.2px);
  background-position: 50% 50%;
  background-size: 24px 24px;
  -webkit-mask-image: radial-gradient(120% 95% at 50% 40%, #000 25%, transparent 88%);
  mask-image: radial-gradient(120% 95% at 50% 40%, #000 25%, transparent 88%);
  opacity: 0.8;
}

.landing-texture--hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    48% 36% at 50% 27%,
    color-mix(in srgb, var(--landing-bg) 90%, transparent),
    transparent 72%
  );
  pointer-events: none;
}

.landing-texture--soft::before {
  opacity: 0.45;
}

/* ---------- Sections ---------- */

/* Each section owns one screen: content is vertically centred and the next section
   starts below the fold. Taller sections simply grow past the viewport. */
.landing-section {
  display: flex;
  align-items: center;
  min-height: calc(100vh - 5rem);
  min-height: calc(100svh - 5rem);
  padding-block: clamp(56px, 6vh, 88px);
  scroll-margin-top: 80px;
}

.landing-section-heading {
  max-width: 770px;
  margin: 0 auto 120px;
  text-align: center;
}

.landing-heading {
  margin: 24px 0;
  font-size: clamp(30px, 3.35vw, 48px);
  font-weight: 700;
  line-height: 1.28;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

/* ---------- Introduction ---------- */

.landing-intro-grid {
  display: grid;
  grid-template-columns: minmax(0, 360px) minmax(0, 720px);
  gap: 80px;
  align-items: center;
  margin-top: 64px;
}

.landing-checklist {
  display: grid;
  gap: 25px;
  font-size: 15px;
}

.landing-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  line-height: 1.7;
}

.landing-checklist svg {
  flex: 0 0 18px;
  width: 18px;
  margin-top: 3px;
}

.landing-client-support {
  border-top: 1px solid var(--landing-line);
  margin-top: 32px;
  padding-top: 28px;
}

.landing-client-support h3 {
  margin-bottom: 16px;
  font-size: 13px;
  font-weight: 500;
}

.landing-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.landing-badges span,
.landing-badges a,
.landing-badge,
.landing-model-tags span {
  border: 1px solid var(--landing-line);
  border-radius: 7px;
  background: var(--landing-bg);
  padding: 6px 10px;
  font-size: 11px;
  color: var(--landing-muted);
  text-decoration: none;
}

.landing-badges a:hover {
  border-color: var(--landing-line-strong);
  color: var(--landing-ink);
}

/* ---------- Protocol panel ---------- */

.landing-protocol {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--landing-line);
  border-radius: 20px;
  background: var(--landing-bg);
  box-shadow: 0 16px 48px rgba(24, 24, 27, 0.05);
}

.landing-protocol-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid var(--landing-line);
  background: var(--landing-soft);
  padding: 16px 20px;
}

.landing-dots {
  display: flex;
  gap: 5px;
}

.landing-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--landing-line-strong);
}

.landing-tabs {
  display: flex;
  gap: 2px;
}

.landing-tab {
  border-radius: 8px;
  padding: 7px 14px;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 11px;
  line-height: 1.6;
  color: var(--landing-muted);
  transition: background 0.15s ease, color 0.15s ease;
}

.landing-tab:hover {
  color: var(--landing-ink);
}

.landing-tab[aria-selected='true'] {
  background: var(--landing-bg);
  color: var(--landing-ink);
  box-shadow: 0 1px 2px rgba(24, 24, 27, 0.06);
}

.landing-endpoint {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid var(--landing-line);
  padding: 20px 24px;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 10px;
  line-height: 1.6;
}

.landing-endpoint > span:first-child {
  font-weight: 700;
}

.landing-endpoint code {
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--landing-muted);
}

.landing-status {
  margin-left: auto;
  border: 1px solid var(--landing-line);
  border-radius: 5px;
  padding: 3px 7px;
  white-space: nowrap;
}

.landing-code {
  padding: 20px 24px;
}

.landing-code-label {
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 10px;
  line-height: 1.6;
  letter-spacing: 0.12em;
  color: var(--landing-muted);
}

.landing-code pre {
  max-height: 200px;
  margin-top: 12px;
  overflow: auto;
  padding-bottom: 4px;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 12px;
  line-height: 1.55;
  tab-size: 2;
}

.landing-response {
  border-top: 1px solid var(--landing-line);
  background: var(--landing-soft);
}

.landing-response pre {
  max-height: 240px;
}

.landing-protocol-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-top: 1px solid var(--landing-line);
  padding: 14px 24px;
  font-size: 10px;
  color: var(--landing-muted);
}

.landing-protocol-panel {
  animation: protocol-in 0.18s ease;
}

@keyframes protocol-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

/* ---------- Intro: SDK diff ---------- */

.landing-sdk-panel {
  min-width: 0;
}

.landing-sdk-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.landing-sdk-name {
  border: 1px solid var(--landing-line);
  border-radius: 5px;
  padding: 2px 7px;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.02em;
  color: var(--landing-muted);
  white-space: nowrap;
}

.landing-sdk-pre {
  max-height: 340px;
  margin-top: 0;
}

.landing-sdk-line {
  display: block;
  white-space: pre;
  border-radius: 3px;
  padding-inline: 6px;
}

.landing-sdk-line.is-ctx {
  color: var(--landing-muted);
}

.landing-sdk-line.is-minus {
  color: var(--landing-muted);
  opacity: 0.5;
  text-decoration: line-through;
  text-decoration-thickness: 1px;
}

.landing-sdk-line.is-plus {
  color: var(--landing-ink);
  background: color-mix(in srgb, var(--landing-ink) 8%, transparent);
  box-shadow: inset 2px 0 0 var(--landing-ink);
}

/* ---------- Trust strip ---------- */

/* ---------- Quickstart ---------- */

.landing-quickstart-grid {
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
  gap: 64px;
  align-items: start;
  margin-top: 56px;
}

.landing-steps {
  display: grid;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.landing-steps li {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  border-top: 1px solid var(--landing-line);
  padding: 20px 0;
}

.landing-steps li:first-child {
  border-top: 0;
  padding-top: 0;
}

.landing-step-index {
  padding-top: 3px;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--landing-muted);
}

.landing-steps h3 {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.landing-steps p {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.85;
  color: var(--landing-muted);
}

.landing-quickstart-code {
  min-width: 0;
}

.landing-quickstart-code pre {
  max-height: 260px;
}

.landing-copy-btn {
  border: 1px solid var(--landing-line);
  border-radius: 7px;
  background: var(--landing-bg);
  padding: 5px 11px;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--landing-muted);
  transition: color 0.15s ease, border-color 0.15s ease;
}

.landing-copy-btn:hover {
  border-color: var(--landing-line-strong);
  color: var(--landing-ink);
}

/* ---------- Pricing ---------- */

.landing-pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.landing-pricing-card {
  padding: 28px;
}

.landing-pricing-card h3 {
  font-size: 15px;
  font-weight: 600;
}

.landing-pricing-card p {
  margin-top: 10px;
  color: var(--landing-muted);
  font-size: 13px;
  line-height: 1.85;
}

/* ---------- Cards ---------- */

.landing-advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.landing-card {
  border: 1px solid var(--landing-line);
  border-radius: 24px;
  background: linear-gradient(145deg, var(--landing-bg), var(--landing-soft));
  padding: 32px;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.landing-card:hover {
  transform: translateY(-4px);
  border-color: var(--landing-line-strong);
  box-shadow: 0 18px 40px rgba(24, 24, 27, 0.06);
}

.landing-feature-card {
  min-height: 288px;
}

.landing-feature-card h3 {
  margin: 28px 0 14px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.landing-feature-card p {
  color: var(--landing-muted);
  font-size: 14px;
  line-height: 1.9;
}

/* ---------- Models ---------- */

.landing-model-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.landing-model-card {
  min-height: 354px;
  display: flex;
  flex-direction: column;
}

.landing-model-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.landing-model-avatar {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 1px solid var(--landing-line);
  border-radius: 12px;
  background: var(--landing-bg);
}

.landing-model-card h3 {
  margin: 22px 0 12px;
  font-size: 24px;
  font-weight: 650;
  letter-spacing: -0.02em;
}

.landing-model-tags {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.landing-model-tags span {
  padding: 4px 8px;
}

.landing-model-status {
  display: flex;
  flex-direction: column;
  gap: 14px;
  border-top: 1px solid var(--landing-line);
  margin-top: auto;
  padding-top: 20px;
  font-size: 11px;
  color: var(--landing-muted);
}

.landing-model-status > span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.landing-model-status i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--landing-muted);
}

.landing-model-status strong {
  margin-left: auto;
  font-weight: 400;
}

/* Bottom-right action shared by the quickstart and migration sections. */
.landing-section-action {
  display: flex;
  justify-content: flex-end;
  margin-top: 28px;
}

/* ---------- CTA & footer ---------- */

.landing-cta {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  /* A touch shorter than a full screen, so the closing block stays tight. */
  min-height: calc(100vh - 5rem - 80px);
  min-height: calc(100svh - 5rem - 80px);
  border-top: 1px solid var(--landing-line);
  background: var(--landing-soft);
  text-align: center;
}

.landing-cta-content {
  position: relative;
  z-index: 1;
  padding-block: 56px;
}

.landing-cta .landing-heading {
  margin-bottom: 12px;
}

.landing-cta-small {
  margin-top: 8px;
  font-size: 12px;
  color: var(--landing-muted);
}

.landing-cta .landing-btn {
  margin-top: 32px;
}

.landing-footer {
  padding-block: 0 28px;
  background: var(--landing-soft);
}

.landing-footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border: 1px solid var(--landing-line);
  border-radius: 20px;
  background: var(--landing-bg);
  padding: 24px 28px;
  font-size: 12px;
  color: var(--landing-muted);
}

.landing-footer-link {
  color: var(--landing-muted);
  text-decoration: none;
  transition: color 0.15s ease;
}

.landing-footer-link:hover {
  color: var(--landing-ink);
}

/* ---------- Scroll reveal ---------- */

.landing-reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.landing-reveal.is-revealed {
  opacity: 1;
  transform: none;
}

/* ---------- Responsive ---------- */

@media (max-width: 1023px) {
  .landing-intro-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .landing-intro-side {
    max-width: 600px;
  }

  .landing-advantages-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .landing-model-grid {
    gap: 16px;
  }

  .landing-card {
    padding: 24px;
  }
}

@media (max-width: 639px) {
  .landing-container {
    width: calc(100% - 40px);
  }

  .landing-section {
    padding-block: 64px;
  }

  .landing-section-heading {
    margin-bottom: 96px;
  }

  .landing-heading {
    margin-block: 20px;
    font-size: 30px;
  }

  .landing-description {
    font-size: 14px;
  }

  .landing-hero-content {
    padding-block: 48px;
  }

  .landing-hero {
    padding-bottom: 64px;
  }

  .landing-hero-title strong {
    font-size: 40px;
  }

  .landing-actions {
    flex-direction: column;
    align-items: stretch;
    margin-top: 44px;
  }

  .landing-actions .landing-btn {
    width: 100%;
  }

  .landing-advantages-grid,
  .landing-model-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .landing-feature-card {
    min-height: 215px;
  }

  .landing-feature-card h3 {
    margin-top: 24px;
  }

  .landing-model-card {
    min-height: 340px;
  }

  .landing-protocol-toolbar {
    justify-content: center;
    padding: 12px;
  }

  .landing-dots {
    display: none;
  }

  .landing-tab {
    padding-inline: 13px;
  }

  .landing-endpoint {
    gap: 8px;
    padding: 16px;
    font-size: 9px;
  }

  .landing-code {
    padding: 18px 16px;
  }

  .landing-code pre {
    font-size: 11px;
  }

  .landing-protocol-footer {
    padding-inline: 16px;
  }

  .landing-cta {
    min-height: 420px;
  }

  .landing-cta-content {
    padding-block: 72px;
  }

  .landing-cta .landing-btn {
    width: 100%;
  }

  .landing-footer-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 20px;
  }
}

@media (max-width: 1023px) {
  .landing-quickstart-grid {
    grid-template-columns: 1fr;
    gap: 36px;
    margin-top: 40px;
  }

  .landing-pricing-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .landing-section-action .landing-btn {
    width: 100%;
  }

  .landing-pricing-grid {
    grid-template-columns: 1fr;
  }

  .landing-pricing-card {
    padding: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .landing-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .landing-btn,
  .landing-card,
  .landing-nav-link,
  .landing-icon-btn,
  .landing-login,
  .landing-mobile-link {
    transition: none;
  }

  .landing-protocol-panel,
  .landing-mobile-menu {
    animation: none;
  }

  .landing-card:hover {
    transform: none;
  }
}
</style>
