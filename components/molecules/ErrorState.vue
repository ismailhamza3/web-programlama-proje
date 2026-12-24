<script setup lang="ts">
withDefaults(defineProps<{ title?: string; message?: string; retry?: boolean }>(), {
  title: 'Bir sorun oluştu',
  message: 'Veriler yüklenemedi. Lütfen tekrar deneyin.',
  retry: true,
})
const emit = defineEmits<{ (e: 'retry'): void }>()
</script>

<template>
  <div class="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
    <span class="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-500"><AppIcon name="alert" :size="26" /></span>
    <h3 class="text-lg font-bold text-red-800">{{ title }}</h3>
    <p class="max-w-md text-sm text-red-700">{{ message }}</p>
    <AppButton v-if="retry" variant="danger" size="sm" @click="emit('retry')"><AppIcon name="refresh" :size="16" />Tekrar dene</AppButton>
  </div>
</template>
