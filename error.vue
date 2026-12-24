<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const is404 = computed(() => props.error.statusCode === 404)
const title = computed(() => (is404.value ? 'Sayfa bulunamadı' : 'Bir şeyler ters gitti'))
const text = computed(() =>
  is404.value
    ? 'Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.'
    : 'Beklenmeyen bir hata oluştu. Lütfen daha sonra tekrar deneyin.',
)

useHead({ title: () => `${props.error.statusCode} - ${title.value}` })

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <div class="container-page flex flex-col items-center py-20 text-center">
      <p class="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-8xl font-black text-transparent">{{ error.statusCode }}</p>
      <h1 class="mt-4 text-3xl font-extrabold">{{ title }}</h1>
      <p class="mt-2 max-w-md text-slate-500">{{ text }}</p>
      <p v-if="!is404 && error.message" class="mt-2 max-w-md rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500">{{ error.message }}</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <AppButton size="lg" @click="handleError">Ana sayfaya dön</AppButton>
        <AppButton size="lg" variant="outline" to="/campaigns">Kampanyalara göz at</AppButton>
      </div>
    </div>
  </NuxtLayout>
</template>
