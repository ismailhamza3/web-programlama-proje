<script setup lang="ts">
// Eşleşmeyen tüm adresler için: Vue Router uyarısı vermeden doğru 404 durum koduyla error.vue gösterilir.
throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Sayfa bulunamadı', fatal: true })
</script>

<template>
  <div />
</template>
