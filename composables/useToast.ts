export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string) => ui.pushToast('success', message),
    error: (message: string) => ui.pushToast('error', message),
    info: (message: string) => ui.pushToast('info', message),
  }
}
