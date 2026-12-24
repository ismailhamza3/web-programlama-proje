<script setup lang="ts">
import { formatPrice } from '~/utils/format'

const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <BaseDrawer :open="ui.drawer === 'minicart'" :title="`Sepetim (${cart.count})`" @close="ui.closeDrawer()">
    <div v-if="cart.items.length === 0" class="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
      <span class="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400"><AppIcon name="cart" :size="30" /></span>
      <p class="font-bold">Sepetiniz boş</p>
      <p class="text-sm text-slate-500">Beğendiğiniz ürünleri sepete ekleyerek alışverişe başlayın.</p>
      <AppButton to="/" variant="outline" @click="ui.closeDrawer()">Alışverişe başla</AppButton>
    </div>

    <div v-else class="space-y-5 p-5">
      <div class="rounded-xl bg-slate-50 p-3 text-xs">
        <p v-if="cart.freeShipping" class="font-semibold text-emerald-700">Tebrikler! Ücretsiz kargo kazandınız.</p>
        <p v-else class="text-slate-600">
          Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekleyin.
        </p>
      </div>
      <CartItemRow
        v-for="item in cart.items"
        :key="item.key"
        :item="item"
        compact
        @update-quantity="cart.setQuantity(item.key, $event)"
        @remove="cart.remove(item.key)"
      />
    </div>

    <template v-if="cart.items.length" #footer>
      <div class="mb-4 flex items-center justify-between">
        <span class="text-sm text-slate-600">Ara toplam</span>
        <AppPrice :value="cart.subtotal" size="lg" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <AppButton to="/cart" variant="outline" @click="ui.closeDrawer()">Sepete Git</AppButton>
        <AppButton to="/checkout" variant="accent" @click="ui.closeDrawer()">Ödemeye Geç</AppButton>
      </div>
    </template>
  </BaseDrawer>
</template>
