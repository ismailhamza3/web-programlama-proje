<script setup lang="ts">
const props = defineProps<{ min?: number; max?: number; floor: number; ceil: number }>()
const emit = defineEmits<{ (e: 'apply', value: { min?: number; max?: number }): void }>()

const minText = ref(props.min !== undefined ? String(props.min) : '')
const maxText = ref(props.max !== undefined ? String(props.max) : '')

watch(
  () => [props.min, props.max],
  ([a, b]) => {
    minText.value = a !== undefined ? String(a) : ''
    maxText.value = b !== undefined ? String(b) : ''
  },
)

function apply() {
  const a = minText.value.trim() === '' ? undefined : Number(minText.value)
  const b = maxText.value.trim() === '' ? undefined : Number(maxText.value)
  emit('apply', {
    min: a !== undefined && Number.isFinite(a) ? a : undefined,
    max: b !== undefined && Number.isFinite(b) ? b : undefined,
  })
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex items-center gap-2">
      <AppInput v-model="minText" type="number" inputmode="numeric" :placeholder="`En az ${Math.floor(floor)}`" />
      <span class="text-slate-400">–</span>
      <AppInput v-model="maxText" type="number" inputmode="numeric" :placeholder="`En çok ${Math.ceil(ceil)}`" />
    </div>
    <AppButton size="sm" variant="outline" block @click="apply">Fiyat aralığını uygula</AppButton>
  </div>
</template>
