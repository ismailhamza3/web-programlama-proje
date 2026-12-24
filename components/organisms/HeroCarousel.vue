<script setup lang="ts">
import type { Banner } from '~/types'

const props = withDefaults(defineProps<{ banners: Banner[]; interval?: number }>(), { interval: 6000 })

const index = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const go = (i: number) => {
  index.value = (i + props.banners.length) % props.banners.length
}

function start() {
  stop()
  if (props.banners.length > 1) timer = setInterval(() => go(index.value + 1), props.interval)
}
function stop() {
  if (timer) clearInterval(timer)
}

onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section class="relative overflow-hidden" aria-roledescription="carousel" aria-label="Öne çıkan kampanyalar" @mouseenter="stop" @mouseleave="start">
    <div class="relative h-[560px]">
      <div
        v-for="(b, i) in banners"
        :key="b.id"
        class="absolute inset-0 bg-gradient-to-br from-[#d4d6da] to-[#f6f7f8] transition-opacity duration-700"
        :class="i === index ? 'opacity-100' : 'pointer-events-none opacity-0'"
        :aria-hidden="i !== index"
        :inert="i !== index"
      >
        <div class="mx-auto grid h-full max-w-[1440px] content-center items-center gap-4 px-6 sm:px-16 lg:grid-cols-2">
          <div class="text-center lg:text-left">
            <p class="text-xl text-[#181818] lg:text-3xl">NOVA Seçkisi</p>
            <h2 class="mt-2 text-3xl font-semibold leading-tight text-[#181818] lg:text-5xl">{{ b.title }}</h2>
            <p class="mt-4 text-base text-[#333] lg:text-2xl">{{ b.subtitle }}</p>
            <AppButton class="mt-6" size="lg" :to="b.link">{{ b.cta }}<AppIcon name="arrow-right" :size="18" /></AppButton>
          </div>
          <div class="mx-auto aspect-[4/3] h-44 sm:h-56 lg:h-auto lg:w-full">
            <AppProductImage :hue="b.hue" :category-id="['c01', 'c02', 'c04', 'c01'][i % 4]" :name="b.title" :rounded="false" bare />
          </div>
        </div>
      </div>
    </div>

    <template v-if="banners.length > 1">
      <button type="button" class="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow hover:bg-white sm:flex" aria-label="Önceki" @click="go(index - 1)">
        <AppIcon name="chevron-left" />
      </button>
      <button type="button" class="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow hover:bg-white sm:flex" aria-label="Sonraki" @click="go(index + 1)">
        <AppIcon name="chevron-right" />
      </button>
      <div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          v-for="(b, i) in banners"
          :key="b.id"
          type="button"
          class="h-1 transition-all"
          :class="i === index ? 'w-10 bg-ink-900' : 'w-10 bg-ink-900/25'"
          :aria-label="`${i + 1}. slayt`"
          @click="go(i)"
        />
      </div>
    </template>
  </section>
</template>
