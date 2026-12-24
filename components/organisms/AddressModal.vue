<script setup lang="ts">
import { minLength, phoneTR, required } from '~/utils/validators'

const ui = useUiStore()
const addresses = useAddressesStore()
const toast = useToast()

const blank = { title: '', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '' }
const form = useFormValidation(
  { ...blank },
  {
    title: [required('Adres başlığı')],
    fullName: [required('Ad soyad'), minLength(3, 'Ad soyad')],
    phone: [required('Telefon'), phoneTR],
    city: [required('İl')],
    district: [required('İlçe')],
    line: [required('Adres'), minLength(10, 'Adres')],
    postalCode: [required('Posta kodu'), (v) => (/^\d{5}$/.test(v.trim()) ? true : 'Posta kodu 5 haneli olmalıdır')],
  },
)
const saving = ref(false)
const editingId = computed(() => ui.editingAddressId)

watch(
  () => ui.modal,
  (m) => {
    if (m !== 'address') return
    const existing = addresses.byId(editingId.value)
    form.reset(existing ? { ...existing } : { ...blank })
  },
)

async function submit() {
  if (!form.validate()) return
  saving.value = true
  try {
    await addresses.save({ ...form.values }, editingId.value)
    toast.success(editingId.value ? 'Adres güncellendi' : 'Adres eklendi')
    ui.closeModal()
  } catch {
    toast.error('Adres kaydedilemedi')
  } finally {
    saving.value = false
  }
}

const fields = [
  { key: 'title', label: 'Adres başlığı', placeholder: 'Ev, iş…', span: 2 },
  { key: 'fullName', label: 'Ad soyad', placeholder: '', span: 1 },
  { key: 'phone', label: 'Cep telefonu', placeholder: '5XX XXX XX XX', span: 1 },
  { key: 'city', label: 'İl', placeholder: '', span: 1 },
  { key: 'district', label: 'İlçe', placeholder: '', span: 1 },
  { key: 'postalCode', label: 'Posta kodu', placeholder: '34000', span: 2 },
] as const
</script>

<template>
  <BaseModal :open="ui.modal === 'address'" :title="editingId ? 'Adresi Düzenle' : 'Yeni Adres Ekle'" @close="ui.closeModal()">
    <form class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="submit">
      <FormField
        v-for="f in fields"
        :key="f.key"
        :label="f.label"
        :for="`addr-${f.key}`"
        :error="form.errorOf(f.key)"
        :class="f.span === 2 ? 'sm:col-span-2' : ''"
        required
      >
        <AppInput :id="`addr-${f.key}`" v-model="form.values[f.key]" :placeholder="f.placeholder" :invalid="!!form.errorOf(f.key)" @blur="form.touch(f.key)" />
      </FormField>
      <FormField label="Açık adres" for="addr-line" :error="form.errorOf('line')" class="sm:col-span-2" required>
        <AppTextarea id="addr-line" v-model="form.values.line" :rows="3" :invalid="!!form.errorOf('line')" @blur="form.touch('line')" />
      </FormField>
      <div class="flex justify-end gap-3 sm:col-span-2">
        <AppButton variant="ghost" @click="ui.closeModal()">Vazgeç</AppButton>
        <AppButton type="submit" :loading="saving">Kaydet</AppButton>
      </div>
    </form>
  </BaseModal>
</template>
