<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <ClientOnly>
    <div class="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:items-end sm:px-6" aria-live="polite">
      <TransitionGroup name="pop">
        <ToastItem v-for="t in ui.toasts" :key="t.id" :kind="t.kind" :message="t.message" @close="ui.dismissToast(t.id)" />
      </TransitionGroup>
    </div>
  </ClientOnly>
</template>
