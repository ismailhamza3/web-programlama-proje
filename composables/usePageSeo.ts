/** Başlık, açıklama ve Open Graph etiketlerini tek yerden tanımlar. */
export function usePageSeo(opts: { title: MaybeRefOrGetter<string>; description?: MaybeRefOrGetter<string>; noindex?: boolean }) {
  const siteName = useRuntimeConfig().public.siteName
  const description = computed(
    () => toValue(opts.description) ?? 'NOVA: bilgisayar, monitör, telefon ve oyuncu ekipmanlarında örnek e-ticaret deneyimi.',
  )
  useSeoMeta({
    title: () => toValue(opts.title),
    description: () => description.value,
    ogTitle: () => toValue(opts.title),
    ogDescription: () => description.value,
    ogType: 'website',
    ogSiteName: siteName,
    twitterCard: 'summary',
    robots: opts.noindex ? 'noindex, nofollow' : 'index, follow',
  })
}
