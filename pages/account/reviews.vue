<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
usePageSeo({ title: 'Değerlendirmelerim', noindex: true })

const reviews = useReviewsStore()
const toast = useToast()

onMounted(() => reviews.loadMine())

async function remove(id: string) {
  await reviews.remove(id)
  toast.info('Yorum silindi')
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-extrabold">Değerlendirmelerim</h1>

    <div v-if="reviews.loading" class="space-y-3"><AppSkeleton v-for="n in 2" :key="n" class="h-28 w-full" /></div>
    <EmptyState v-else-if="reviews.mine.length === 0" icon="star" title="Henüz yorum yapmadınız" text="Ürün sayfalarından deneyiminizi paylaşabilirsiniz." />
    <div v-else class="space-y-4">
      <ReviewItem
        v-for="r in reviews.mine"
        :key="r.id"
        :author="r.author"
        :rating="r.rating"
        :title="r.title"
        :comment="r.comment"
        :created-at="r.createdAt"
        :product-name="r.productName"
      >
        <div class="mt-3 flex gap-2">
          <AppButton size="sm" variant="outline" :to="`/product/${r.productId}`">Ürüne git</AppButton>
          <AppButton size="sm" variant="ghost" @click="remove(r.id)"><AppIcon name="trash" :size="14" />Sil</AppButton>
        </div>
      </ReviewItem>
    </div>
  </div>
</template>
