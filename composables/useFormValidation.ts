import type { ValidationRule } from '~/types'

type Rules<T> = { [K in keyof T]?: ValidationRule[] }

/** İstemci taraflı form doğrulaması: değerler, hatalar ve dokunulmuş alanlar. */
export function useFormValidation<T extends Record<string, string>>(initial: T, rules: Rules<T>) {
  const values = reactive({ ...initial }) as T
  const errors = reactive({}) as Partial<Record<keyof T, string>>
  const touched = reactive({}) as Partial<Record<keyof T, boolean>>

  function validateField(key: keyof T): boolean {
    const list = rules[key] ?? []
    for (const rule of list) {
      const result = rule(values[key] as string)
      if (result !== true) {
        errors[key] = result
        return false
      }
    }
    delete errors[key]
    return true
  }

  function touch(key: keyof T) {
    touched[key] = true
    validateField(key)
  }

  function validate(): boolean {
    let valid = true
    for (const key of Object.keys(rules) as (keyof T)[]) {
      touched[key] = true
      if (!validateField(key)) valid = false
    }
    return valid
  }

  function reset(next?: Partial<T>) {
    Object.assign(values, initial, next ?? {})
    for (const k of Object.keys(errors)) delete errors[k as keyof T]
    for (const k of Object.keys(touched)) delete touched[k as keyof T]
  }

  const errorOf = (key: keyof T): string | undefined => (touched[key] ? errors[key] : undefined)

  return { values, errors, touched, validateField, touch, validate, reset, errorOf }
}
