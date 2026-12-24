<script setup lang="ts">
import type { Address } from '~/types'

withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; manage?: boolean }>(), {
  selectable: false,
  selected: false,
  manage: true,
})
const emit = defineEmits<{ (e: 'select'): void; (e: 'edit'): void; (e: 'remove'): void }>()
</script>

<template>
  <div
    class="rounded-2xl border bg-white p-4 text-sm transition"
    :class="[selected ? 'border-brand-500 ring-2 ring-brand-100' : 'border-slate-200', selectable ? 'cursor-pointer hover:border-ink-900' : '']"
    @click="selectable && emit('select')"
  >
    <div class="mb-2 flex items-center justify-between">
      <span class="flex items-center gap-2 font-bold"><AppIcon name="map-pin" :size="16" />{{ address.title }}</span>
      <AppBadge v-if="selected" variant="info">Seçili</AppBadge>
    </div>
    <p class="font-semibold">{{ address.fullName }} · {{ address.phone }}</p>
    <p class="mt-1 text-slate-600">{{ address.line }}</p>
    <p class="text-slate-600">{{ address.district }} / {{ address.city }} {{ address.postalCode }}</p>
    <div v-if="manage" class="mt-3 flex gap-2">
      <AppButton size="sm" variant="outline" @click.stop="emit('edit')"><AppIcon name="edit" :size="14" />Düzenle</AppButton>
      <AppButton size="sm" variant="ghost" @click.stop="emit('remove')"><AppIcon name="trash" :size="14" />Sil</AppButton>
    </div>
  </div>
</template>
