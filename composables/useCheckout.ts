import type { Address } from '~/types'

export type CheckoutStep = 'address' | 'shipping' | 'payment'

export interface CheckoutState {
  step: CheckoutStep
  addressId: string | null
  /** Kayıtlı adres yoksa girilen geçici adres */
  draftAddress: Omit<Address, 'id' | 'uid'> | null
  shippingId: string
  paymentLast4: string
}

/** Ödeme adımlarının paylaşılan durumu (sayfa + özet bileşeni). */
export function useCheckout() {
  const state = useState<CheckoutState>('checkout', () => ({
    step: 'address',
    addressId: null,
    draftAddress: null,
    shippingId: 'standard',
    paymentLast4: '',
  }))

  const steps: { id: CheckoutStep; label: string }[] = [
    { id: 'address', label: 'Adres' },
    { id: 'shipping', label: 'Kargo' },
    { id: 'payment', label: 'Ödeme' },
  ]

  function go(step: CheckoutStep) {
    state.value.step = step
  }

  function reset() {
    state.value = { step: 'address', addressId: null, draftAddress: null, shippingId: 'standard', paymentLast4: '' }
  }

  return { state, steps, go, reset }
}
