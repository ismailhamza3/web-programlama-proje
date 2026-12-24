<script setup lang="ts">
const props = defineProps<{ steps: { id: string; label: string }[]; current: string }>()
const currentIndex = computed(() => props.steps.findIndex((s) => s.id === props.current))
</script>

<template>
  <ol class="flex items-center">
    <li v-for="(s, i) in steps" :key="s.id" class="flex flex-1 items-center last:flex-none">
      <div class="flex items-center gap-2">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
          :class="i < currentIndex ? 'bg-emerald-500 text-white' : i === currentIndex ? 'bg-ink-900 text-white' : 'bg-slate-200 text-slate-500'"
        >
          <AppIcon v-if="i < currentIndex" name="check" :size="16" :stroke-width="3" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span class="hidden text-sm font-semibold sm:block" :class="i <= currentIndex ? 'text-ink-900' : 'text-slate-400'">{{ s.label }}</span>
      </div>
      <span v-if="i < steps.length - 1" class="mx-3 h-0.5 flex-1 rounded" :class="i < currentIndex ? 'bg-emerald-500' : 'bg-slate-200'" />
    </li>
  </ol>
</template>
