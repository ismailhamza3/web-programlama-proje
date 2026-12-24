<script setup lang="ts">
defineProps<{ label: string; for?: string; error?: string; hint?: string; required?: boolean }>()
</script>

<template>
  <div class="space-y-1.5">
    <label :for="$props.for" class="block text-sm font-semibold text-slate-700">
      {{ label }}<span v-if="required" class="ml-0.5 text-red-500">*</span>
    </label>
    <slot />
    <p v-if="error" class="text-xs font-medium text-red-600" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-slate-500">{{ hint }}</p>
  </div>
</template>
