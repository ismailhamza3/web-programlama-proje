// Firebase yapılandırılmamışken kullanılan yerel (localStorage) yedek depo

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* kota dolu veya özel gezinme: sessizce yok say */
  }
}

export const localStore = { read, write }
