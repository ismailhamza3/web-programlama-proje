import type { ValidationRule } from '~/types'

export const required = (label = 'Bu alan'): ValidationRule => (v) =>
  v.trim().length > 0 ? true : `${label} zorunludur`

export const email: ValidationRule = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? true : 'Geçerli bir e-posta adresi girin'

export const minLength = (n: number, label = 'Bu alan'): ValidationRule => (v) =>
  v.length >= n ? true : `${label} en az ${n} karakter olmalıdır`

export const phoneTR: ValidationRule = (v) =>
  /^(\+90|0)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/.test(v.trim()) ? true : 'Geçerli bir cep telefonu girin (5XX XXX XX XX)'

export const cardNumber: ValidationRule = (v) =>
  /^\d{16}$/.test(v.replace(/\s/g, '')) ? true : 'Kart numarası 16 haneli olmalıdır'

export const cardExpiry: ValidationRule = (v) => {
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.trim())
  if (!m) return 'AA/YY biçiminde girin'
  const month = Number(m[1])
  const year = 2000 + Number(m[2])
  const end = new Date(year, month, 0, 23, 59, 59)
  return end.getTime() >= Date.now() ? true : 'Kartın son kullanma tarihi geçmiş'
}

export const cvc: ValidationRule = (v) => (/^\d{3,4}$/.test(v.trim()) ? true : 'CVC 3 veya 4 haneli olmalıdır')

export const strongPassword: ValidationRule = (v) =>
  v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) ? true : 'En az 8 karakter, harf ve rakam içermelidir'

export const matches = (getOther: () => string, message = 'Değerler eşleşmiyor'): ValidationRule => (v) =>
  v === getOther() ? true : message
