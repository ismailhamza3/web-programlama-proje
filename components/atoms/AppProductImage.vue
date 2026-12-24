<script setup lang="ts">
// Özgün, kodla çizilen ürün görselleri (stüdyo çekimi hissi). Harici fotoğraf kullanılmaz.
const props = withDefaults(
  defineProps<{ hue: number; categoryId?: string; name?: string; shift?: number; rounded?: boolean; bare?: boolean }>(),
  { categoryId: 'c01', name: '', shift: 0, rounded: true },
)

const uid = useId()
const h = computed(() => (props.hue + props.shift + 360) % 360)
const screen = computed(() => [`hsl(${h.value} 85% 58%)`, `hsl(${(h.value + 60) % 360} 80% 32%)`, `hsl(${(h.value + 120) % 360} 70% 10%)`])
const kind = computed(
  () =>
    ({ c01: 'laptop', c02: 'gaming', c03: 'tower', c04: 'monitor', c05: 'gpu', c06: 'board', c07: 'router', c08: 'phone', c09: 'mouse', c10: 'headset' })[props.categoryId] ?? 'laptop',
)
const url = (n: string) => `url(#${uid}-${n})`
</script>

<template>
  <svg viewBox="0 0 400 300" class="h-full w-full" :class="rounded ? 'rounded-xl' : ''" role="img" :aria-label="name || 'Ürün görseli'">
    <defs>
      <radialGradient :id="`${uid}-bg`" cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#e6e8ec" />
      </radialGradient>
      <linearGradient :id="`${uid}-metal`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e3e6ea" />
        <stop offset="1" stop-color="#8d939c" />
      </linearGradient>
      <linearGradient :id="`${uid}-dark`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#4a4e57" />
        <stop offset="1" stop-color="#14161a" />
      </linearGradient>
      <linearGradient :id="`${uid}-screen`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" :stop-color="screen[0]" />
        <stop offset="0.55" :stop-color="screen[1]" />
        <stop offset="1" :stop-color="screen[2]" />
      </linearGradient>
      <radialGradient :id="`${uid}-shadow`">
        <stop offset="0" stop-color="#000" stop-opacity="0.28" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect v-if="!bare" width="400" height="300" :fill="url('bg')" />
    <ellipse cx="200" cy="254" rx="165" ry="16" :fill="url('shadow')" />

    <g v-if="kind === 'laptop' || kind === 'gaming'">
      <rect x="82" y="56" width="236" height="160" rx="9" :fill="url('dark')" />
      <rect x="89" y="63" width="222" height="144" rx="3" :fill="url('screen')" />
      <path d="M89 170 C150 110 210 200 311 105 V207 H89Z" fill="#fff" opacity="0.14" />
      <path d="M62 216 H338 L370 244 Q370 250 362 250 H38 Q30 250 30 244Z" :fill="kind === 'gaming' ? url('dark') : url('metal')" />
      <path d="M82 221 H318 L332 235 H68Z" fill="#000" opacity="0.28" />
      <rect x="168" y="238" width="64" height="7" rx="2" fill="#000" opacity="0.18" />
      <path v-if="kind === 'gaming'" d="M40 248 H360" :stroke="screen[0]" stroke-width="3" />
    </g>

    <g v-else-if="kind === 'monitor'">
      <rect x="54" y="34" width="292" height="172" rx="6" :fill="url('dark')" />
      <rect x="60" y="40" width="280" height="156" :fill="url('screen')" />
      <path d="M60 160 C130 90 230 210 340 80 V196 H60Z" fill="#fff" opacity="0.14" />
      <path d="M188 206 H212 L218 244 H182Z" :fill="url('metal')" />
      <rect x="142" y="242" width="116" height="10" rx="5" :fill="url('metal')" />
    </g>

    <g v-else-if="kind === 'phone'">
      <rect x="112" y="30" width="90" height="220" rx="17" :fill="url('metal')" />
      <rect x="122" y="42" width="34" height="62" rx="12" :fill="url('dark')" />
      <circle cx="139" cy="59" r="9" fill="#0b0d10" stroke="#777" stroke-width="2" />
      <circle cx="139" cy="86" r="9" fill="#0b0d10" stroke="#777" stroke-width="2" />
      <rect x="196" y="34" width="94" height="218" rx="18" :fill="url('dark')" />
      <rect x="201" y="39" width="84" height="208" rx="14" :fill="url('screen')" />
      <circle cx="243" cy="49" r="3.5" fill="#000" />
    </g>

    <g v-else-if="kind === 'tower'">
      <rect x="130" y="34" width="140" height="216" rx="10" :fill="url('dark')" />
      <rect x="142" y="48" width="80" height="188" rx="6" fill="#0c0e12" />
      <g fill="none" :stroke="screen[0]" stroke-width="4">
        <circle cx="182" cy="86" r="26" />
        <circle cx="182" cy="142" r="26" />
        <circle cx="182" cy="198" r="26" />
      </g>
      <rect x="240" y="50" width="12" height="90" rx="6" :fill="url('metal')" />
    </g>

    <g v-else-if="kind === 'gpu'">
      <rect x="42" y="88" width="318" height="128" rx="14" :fill="url('dark')" />
      <rect x="30" y="80" width="12" height="148" rx="2" :fill="url('metal')" />
      <rect x="90" y="216" width="150" height="14" fill="#c9a13b" />
      <g v-for="x in [108, 200, 292]" :key="x" :transform="`translate(${x} 152)`">
        <circle r="43" fill="#0b0d10" stroke="#5c616b" stroke-width="3" />
        <path v-for="n in 9" :key="n" d="M0 -12 Q22 -32 14 -39 Q-4 -34 0 -12" fill="#3b3f48" :transform="`rotate(${n * 40})`" />
        <circle r="11" :fill="url('metal')" />
      </g>
      <rect x="60" y="94" width="282" height="3" :fill="screen[0]" />
    </g>

    <g v-else-if="kind === 'board'">
      <rect x="92" y="32" width="216" height="220" rx="6" :fill="url('dark')" />
      <rect x="150" y="62" width="74" height="74" :fill="url('metal')" />
      <rect x="165" y="77" width="44" height="44" fill="#2a2d33" />
      <rect v-for="x in [240, 254, 268, 282]" :key="x" :x="x" y="52" width="8" height="112" rx="2" fill="#777d87" />
      <rect x="104" y="44" width="30" height="100" rx="4" :fill="url('metal')" />
      <rect v-for="y in [172, 198, 224]" :key="y" x="108" :y="y" width="130" height="10" rx="2" fill="#777d87" />
      <rect x="252" y="182" width="44" height="52" rx="6" :fill="screen[1]" />
    </g>

    <g v-else-if="kind === 'router'">
      <g stroke="#2a2d33" stroke-width="11" stroke-linecap="round">
        <path d="M100 190 L68 66" />
        <path d="M160 184 L150 52" />
        <path d="M240 184 L250 52" />
        <path d="M300 190 L332 66" />
      </g>
      <path d="M92 176 H308 L348 226 Q350 246 328 246 H72 Q50 246 52 226Z" :fill="url('dark')" />
      <path d="M70 228 H330" :stroke="screen[0]" stroke-width="3" />
      <circle v-for="x in [170, 190, 210, 230]" :key="x" :cx="x" cy="212" r="3.5" :fill="screen[0]" />
    </g>

    <g v-else-if="kind === 'mouse'">
      <path d="M200 46 C262 46 284 100 280 165 C277 220 248 252 200 252 C152 252 123 220 120 165 C116 100 138 46 200 46Z" :fill="url('dark')" />
      <path d="M200 48 V132 M122 134 Q200 158 278 134" fill="none" stroke="#0a0b0d" stroke-width="3" />
      <rect x="191" y="76" width="18" height="38" rx="9" :fill="url('metal')" />
      <path d="M136 186 Q200 262 264 186" fill="none" :stroke="screen[0]" stroke-width="4" />
    </g>

    <g v-else>
      <path d="M110 168 C96 22 304 22 290 168" fill="none" :stroke="url('dark')" stroke-width="22" stroke-linecap="round" />
      <rect x="78" y="142" width="68" height="108" rx="30" :fill="url('dark')" />
      <rect x="254" y="142" width="68" height="108" rx="30" :fill="url('dark')" />
      <ellipse cx="112" cy="196" rx="17" ry="34" fill="none" :stroke="screen[0]" stroke-width="4" />
      <ellipse cx="288" cy="196" rx="17" ry="34" fill="none" :stroke="screen[0]" stroke-width="4" />
    </g>
  </svg>
</template>
