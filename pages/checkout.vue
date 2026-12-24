<script setup lang="ts">
import { cardExpiry, cardNumber, cvc, minLength, phoneTR, required } from '~/utils/validators'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_METHODS, formatPrice } from '~/utils/format'
import type { Address } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
usePageSeo({ title: 'Ödeme', noindex: true })

const cart = useCartStore()
const addresses = useAddressesStore()
const orders = useOrdersStore()
const ui = useUiStore()
const toast = useToast()
const { state, steps, go, reset } = useCheckout()

onMounted(async () => {
  await addresses.load()
  if (!state.value.addressId && addresses.list.length) state.value.addressId = addresses.list[0]?.id ?? null
})

// ---- 1) adres ----
const selectedAddress = computed(() => addresses.byId(state.value.addressId))
const addrForm = useFormValidation(
  { title: 'Ev', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '' },
  {
    fullName: [required('Ad soyad'), minLength(3, 'Ad soyad')],
    phone: [required('Telefon'), phoneTR],
    city: [required('İl')],
    district: [required('İlçe')],
    line: [required('Adres'), minLength(10, 'Adres')],
    postalCode: [required('Posta kodu'), (v) => (/^\d{5}$/.test(v.trim()) ? true : 'Posta kodu 5 haneli olmalıdır')],
  },
)
const useNew = ref(false)
watch(
  () => addresses.list.length,
  (n) => {
    if (n === 0) useNew.value = true
  },
  { immediate: true },
)

async function submitAddress() {
  if (useNew.value) {
    if (!addrForm.validate()) return
    const saved = await addresses.save({ ...addrForm.values })
    state.value.addressId = (saved as Address).id
    useNew.value = false
  } else if (!selectedAddress.value) {
    toast.error('Lütfen bir adres seçin')
    return
  }
  go('shipping')
}

// ---- 2) kargo ----
const shippingMethod = computed(() => SHIPPING_METHODS.find((m) => m.id === state.value.shippingId) ?? SHIPPING_METHODS[0]!)
const shippingPrice = computed(() => (cart.subtotal >= FREE_SHIPPING_THRESHOLD && shippingMethod.value.id === 'standard' ? 0 : shippingMethod.value.price))

// ---- 3) ödeme ----
const payForm = useFormValidation(
  { holder: '', number: '', expiry: '', cvc: '' },
  { holder: [required('Kart sahibi')], number: [required('Kart numarası'), cardNumber], expiry: [required('Son kullanma'), cardExpiry], cvc: [required('CVC'), cvc] },
)
const placing = ref(false)

function formatCardNumber(v: string) {
  payForm.values.number = v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
}
function formatExpiry(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 4)
  payForm.values.expiry = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

async function placeOrder() {
  if (!payForm.validate() || !selectedAddress.value) return
  placing.value = true
  try {
    const { id: _id, uid: _uid, ...addr } = selectedAddress.value
    const order = await orders.place({
      items: cart.items,
      subtotal: cart.subtotal,
      shipping: shippingPrice.value,
      address: addr,
      shippingMethod: shippingMethod.value.name,
      paymentLast4: payForm.values.number.replace(/\s/g, '').slice(-4),
    })
    cart.clear()
    reset()
    await navigateTo(`/order-success/${order.id}`)
  } catch {
    toast.error('Sipariş oluşturulamadı, lütfen tekrar deneyin')
  } finally {
    placing.value = false
  }
}

const addrFields = [
  { key: 'fullName', label: 'Ad soyad', span: 2 },
  { key: 'phone', label: 'Cep telefonu', span: 1 },
  { key: 'postalCode', label: 'Posta kodu', span: 1 },
  { key: 'city', label: 'İl', span: 1 },
  { key: 'district', label: 'İlçe', span: 1 },
] as const
</script>

<template>
  <div class="container-page py-8">
    <div class="mx-auto mb-8 max-w-2xl"><StepIndicator :steps="steps" :current="state.step" /></div>

    <div class="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div class="space-y-6">
        <!-- ADRES -->
        <section v-if="state.step === 'address'" class="rounded-2xl bg-white p-6 shadow-card">
          <h1 class="mb-4 text-xl font-extrabold">Teslimat Adresi</h1>

          <div v-if="addresses.list.length && !useNew" class="space-y-3">
            <AddressCard
              v-for="a in addresses.list"
              :key="a.id"
              :address="a"
              selectable
              :selected="a.id === state.addressId"
              :manage="false"
              @select="state.addressId = a.id"
            />
            <AppButton variant="outline" @click="useNew = true"><AppIcon name="plus" :size="16" />Yeni adres ekle</AppButton>
          </div>

          <form v-else class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="submitAddress">
            <FormField
              v-for="f in addrFields"
              :key="f.key"
              :label="f.label"
              :for="`ck-${f.key}`"
              :error="addrForm.errorOf(f.key)"
              :class="f.span === 2 ? 'sm:col-span-2' : ''"
              required
            >
              <AppInput :id="`ck-${f.key}`" v-model="addrForm.values[f.key]" :invalid="!!addrForm.errorOf(f.key)" @blur="addrForm.touch(f.key)" />
            </FormField>
            <FormField label="Açık adres" for="ck-line" :error="addrForm.errorOf('line')" class="sm:col-span-2" required>
              <AppTextarea id="ck-line" v-model="addrForm.values.line" :rows="3" :invalid="!!addrForm.errorOf('line')" @blur="addrForm.touch('line')" />
            </FormField>
            <div v-if="addresses.list.length" class="sm:col-span-2">
              <AppButton variant="ghost" size="sm" @click="useNew = false">Kayıtlı adreslerime dön</AppButton>
            </div>
          </form>

          <div class="mt-6 flex justify-end"><AppButton size="lg" @click="submitAddress">Kargo Seçimine Geç</AppButton></div>
        </section>

        <!-- KARGO -->
        <section v-else-if="state.step === 'shipping'" class="rounded-2xl bg-white p-6 shadow-card">
          <h1 class="mb-4 text-xl font-extrabold">Kargo Yöntemi</h1>
          <div class="space-y-3">
            <label
              v-for="m in SHIPPING_METHODS"
              :key="m.id"
              class="flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition"
              :class="state.shippingId === m.id ? 'border-brand-500 bg-brand-50/50 ring-2 ring-brand-100' : 'border-slate-200 hover:border-ink-900'"
            >
              <AppRadio v-model="state.shippingId" name="shipping" :value="m.id">
                <span><span class="block font-semibold text-ink-900">{{ m.name }}</span><span class="text-xs text-slate-500">{{ m.eta }}</span></span>
              </AppRadio>
              <span class="font-bold tabular-nums">
                <template v-if="m.id === 'standard' && cart.subtotal >= FREE_SHIPPING_THRESHOLD"><span class="text-emerald-600">Ücretsiz</span></template>
                <template v-else-if="m.price === 0">Ücretsiz</template>
                <template v-else>{{ formatPrice(m.price) }}</template>
              </span>
            </label>
          </div>
          <div class="mt-6 flex justify-between">
            <AppButton variant="ghost" @click="go('address')">Geri</AppButton>
            <AppButton size="lg" @click="go('payment')">Ödemeye Geç</AppButton>
          </div>
        </section>

        <!-- ÖDEME -->
        <section v-else class="rounded-2xl bg-white p-6 shadow-card">
          <h1 class="mb-1 text-xl font-extrabold">Ödeme Bilgileri</h1>
          <AppAlert kind="info" class="mb-4 mt-3">Bu bir simülasyondur: gerçek ödeme alınmaz ve kart bilgileriniz saklanmaz. Örn. 4242 4242 4242 4242</AppAlert>
          <form class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="placeOrder">
            <FormField label="Kart üzerindeki isim" for="pay-holder" :error="payForm.errorOf('holder')" class="sm:col-span-2" required>
              <AppInput id="pay-holder" v-model="payForm.values.holder" autocomplete="cc-name" :invalid="!!payForm.errorOf('holder')" @blur="payForm.touch('holder')" />
            </FormField>
            <FormField label="Kart numarası" for="pay-number" :error="payForm.errorOf('number')" class="sm:col-span-2" required>
              <AppInput
                id="pay-number"
                :model-value="payForm.values.number"
                inputmode="numeric"
                autocomplete="cc-number"
                placeholder="0000 0000 0000 0000"
                :invalid="!!payForm.errorOf('number')"
                @update:model-value="formatCardNumber"
                @blur="payForm.touch('number')"
              />
            </FormField>
            <FormField label="Son kullanma (AA/YY)" for="pay-exp" :error="payForm.errorOf('expiry')" required>
              <AppInput
                id="pay-exp"
                :model-value="payForm.values.expiry"
                inputmode="numeric"
                autocomplete="cc-exp"
                placeholder="12/29"
                :invalid="!!payForm.errorOf('expiry')"
                @update:model-value="formatExpiry"
                @blur="payForm.touch('expiry')"
              />
            </FormField>
            <FormField label="CVC" for="pay-cvc" :error="payForm.errorOf('cvc')" required>
              <AppInput id="pay-cvc" v-model="payForm.values.cvc" inputmode="numeric" autocomplete="cc-csc" :maxlength="4" :invalid="!!payForm.errorOf('cvc')" @blur="payForm.touch('cvc')" />
            </FormField>
          </form>
          <div class="mt-6 flex justify-between">
            <AppButton variant="ghost" @click="go('shipping')">Geri</AppButton>
            <AppButton size="lg" variant="accent" :loading="placing" @click="placeOrder"><AppIcon name="lock" :size="18" />Siparişi Tamamla</AppButton>
          </div>
        </section>
      </div>

      <div class="space-y-4">
        <CheckoutSummary :items="cart.items" :subtotal="cart.subtotal" :shipping="state.step === 'address' ? null : shippingPrice" />
        <div v-if="selectedAddress && state.step !== 'address'" class="rounded-2xl bg-white p-5 text-sm shadow-card">
          <p class="mb-1 font-bold">Teslimat adresi</p>
          <p class="text-slate-600">{{ selectedAddress.fullName }}<br />{{ selectedAddress.line }}<br />{{ selectedAddress.district }} / {{ selectedAddress.city }}</p>
          <button type="button" class="mt-2 text-xs font-semibold text-brand-700 hover:underline" @click="go('address')">Değiştir</button>
        </div>
      </div>
    </div>
  </div>
</template>
