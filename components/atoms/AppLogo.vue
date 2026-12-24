<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; size?: number }>(), { light: false, size: 30 })
</script>

<template>
  <span class="font-extrabold italic tracking-tight" :class="light ? 'text-white' : 'text-[#181818]'" :style="{ fontSize: `${size}px` }">NOVA</span>
</template>
