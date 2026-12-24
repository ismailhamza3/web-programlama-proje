<script setup lang="ts">
defineProps<{ resultCount?: number }>()
const ui = useUiStore()
</script>

<template>
  <BaseDrawer :open="ui.drawer === 'filters'" title="Filtrele" side="left" @close="ui.closeDrawer()">
    <div class="px-5"><slot /></div>
    <template #footer>
      <AppButton block @click="ui.closeDrawer()">Sonuçları göster{{ resultCount !== undefined ? ` (${resultCount})` : '' }}</AppButton>
    </template>
  </BaseDrawer>
</template>
