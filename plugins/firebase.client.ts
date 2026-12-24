import { initFirebase, isFirebaseConfigured } from '~/services/firebase'

// Firebase yalnızca istemcide ve yapılandırma girilmişse başlatılır.
export default defineNuxtPlugin(async () => {
  const c = useRuntimeConfig().public
  const settings = {
    apiKey: c.firebaseApiKey,
    authDomain: c.firebaseAuthDomain,
    projectId: c.firebaseProjectId,
    appId: c.firebaseAppId,
  }
  const handles = isFirebaseConfigured(settings) ? await initFirebase(settings) : null
  return { provide: { firebaseReady: Boolean(handles) } }
})
