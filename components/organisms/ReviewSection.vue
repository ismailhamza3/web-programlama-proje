<script setup lang="ts">
import { minLength, required } from '~/utils/validators'
import type { SampleReview } from '~/types'

const props = defineProps<{ productId: string; productName: string; sampleReviews: SampleReview[] }>()

const reviews = useReviewsStore()
const auth = useAuthStore()
const toast = useToast()
const { requireLogin } = useAuth()

onMounted(() => reviews.loadForProduct(props.productId))

interface Row {
  id: string
  author: string
  rating: number
  title: string
  comment: string
  createdAt: string
}

const rows = computed<Row[]>(() => {
  const mine: Row[] = reviews.forProduct.map((r) => ({ id: r.id, author: r.author, rating: r.rating, title: r.title, comment: r.comment, createdAt: r.createdAt }))
  const sample: Row[] = props.sampleReviews.map((r) => ({ id: r.id, author: r.author, rating: r.rating, title: r.title, comment: r.comment, createdAt: r.createdAt }))
  return [...mine, ...sample].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})

const average = computed(() => (rows.value.length ? rows.value.reduce((s, r) => s + r.rating, 0) / rows.value.length : 0))
const distribution = computed(() =>
  [5, 4, 3, 2, 1].map((star) => {
    const n = rows.value.filter((r) => r.rating === star).length
    return { star, n, percent: rows.value.length ? (n / rows.value.length) * 100 : 0 }
  }),
)

const form = useFormValidation({ rating: '5', title: '', comment: '' }, { title: [required('Başlık')], comment: [required('Yorum'), minLength(10, 'Yorum')] })
const saving = ref(false)
const showForm = ref(false)

function openForm() {
  if (requireLogin('Yorum yazmak için giriş yapın')) showForm.value = true
}

async function submit() {
  if (!form.validate()) return
  saving.value = true
  try {
    await reviews.add({ productId: props.productId, productName: props.productName, rating: Number(form.values.rating), title: form.values.title, comment: form.values.comment })
    toast.success('Yorumunuz yayınlandı')
    form.reset()
    showForm.value = false
  } catch {
    toast.error('Yorum kaydedilemedi')
  } finally {
    saving.value = false
  }
}

const ratingOptions = [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} yıldız` }))
</script>

<template>
  <section id="reviews" class="space-y-6">
    <h2 class="text-2xl font-extrabold">Değerlendirmeler</h2>

    <div class="grid gap-6 md:grid-cols-[280px_1fr]">
      <div class="space-y-4 rounded-2xl bg-white p-5 shadow-card">
        <div class="text-center">
          <p class="text-5xl font-extrabold">{{ rows.length ? average.toFixed(1) : '–' }}</p>
          <div class="mt-1 flex justify-center"><AppRating :value="average" :size="18" /></div>
          <p class="mt-1 text-sm text-slate-500">{{ rows.length }} değerlendirme</p>
        </div>
        <ul class="space-y-1.5 text-xs">
          <li v-for="d in distribution" :key="d.star" class="flex items-center gap-2">
            <span class="w-4 text-right font-semibold">{{ d.star }}</span>
            <span class="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><span class="block h-full rounded-full bg-amber-400" :style="{ width: `${d.percent}%` }" /></span>
            <span class="w-5 text-slate-500">{{ d.n }}</span>
          </li>
        </ul>
        <AppButton block variant="outline" @click="openForm">Yorum Yaz</AppButton>
      </div>

      <div class="space-y-4">
        <form v-if="showForm && auth.isLoggedIn" class="space-y-4 rounded-2xl border border-brand-200 bg-brand-50/50 p-5" novalidate @submit.prevent="submit">
          <h3 class="font-bold">Deneyiminizi paylaşın</h3>
          <div class="grid gap-4 sm:grid-cols-3">
            <FormField label="Puan" for="rv-rating"><AppSelect id="rv-rating" v-model="form.values.rating" :options="ratingOptions" /></FormField>
            <FormField label="Başlık" for="rv-title" :error="form.errorOf('title')" class="sm:col-span-2" required>
              <AppInput id="rv-title" v-model="form.values.title" :invalid="!!form.errorOf('title')" @blur="form.touch('title')" />
            </FormField>
          </div>
          <FormField label="Yorumunuz" for="rv-comment" :error="form.errorOf('comment')" required>
            <AppTextarea id="rv-comment" v-model="form.values.comment" :invalid="!!form.errorOf('comment')" @blur="form.touch('comment')" />
          </FormField>
          <div class="flex justify-end gap-3">
            <AppButton variant="ghost" @click="showForm = false">Vazgeç</AppButton>
            <AppButton type="submit" :loading="saving">Yayınla</AppButton>
          </div>
        </form>

        <EmptyState v-if="rows.length === 0" icon="message" title="Henüz değerlendirme yok" text="Bu ürünü ilk değerlendiren siz olun." />
        <ReviewItem v-for="r in rows" :key="r.id" :author="r.author" :rating="r.rating" :title="r.title" :comment="r.comment" :created-at="r.createdAt" />
      </div>
    </div>
  </section>
</template>
