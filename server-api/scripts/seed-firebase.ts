/**
 * Firebase'e test kullanıcısı ve örnek sipariş ekler (.env dolu olmalı).
 * Kullanım: npm run seed:firebase
 */
import { initializeApp } from 'firebase/app'
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, getFirestore, setDoc, terminate } from 'firebase/firestore'
import type { Order, User } from '../../types/index'

process.loadEnvFile()

const app = initializeApp({
  apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID,
})
const auth = getAuth(app)
const db = getFirestore(app)

const email = 'test@nova.local'
const password = 'Test1234'

const cred = await createUserWithEmailAndPassword(auth, email, password).catch((err: { code?: string }) => {
  if (err.code === 'auth/email-already-in-use') return signInWithEmailAndPassword(auth, email, password)
  throw err
})
const uid = cred.user.uid
await updateProfile(cred.user, { displayName: 'Test Kullanıcı' })

const user: User = { uid, email, displayName: 'Test Kullanıcı', phone: '5551234567', createdAt: new Date().toISOString() }
await setDoc(doc(db, 'users', uid), user)

const order: Order = {
  id: `ord_sample_${uid}`,
  uid,
  number: 'NV-100001',
  createdAt: '2026-11-20T14:30:00',
  status: 'delivered',
  lines: [
    { productId: 'p001', name: 'Aero Slim 14 Dizüstü Bilgisayar', hue: 212, categoryId: 'c01', variantLabel: '16 GB / 512 GB', unitPrice: 25999, quantity: 1 },
  ],
  subtotal: 25999,
  shipping: 0,
  total: 25999,
  address: { title: 'Ev', fullName: 'Test Kullanıcı', phone: '5551234567', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mah. Deneme Sok. No: 5', postalCode: '34710' },
  shippingMethod: 'Standart Kargo',
  paymentLast4: '4242',
}
await setDoc(doc(db, 'orders', order.id), order)

console.log(`Hazır: ${email} / ${password} ve 1 örnek sipariş`)
await terminate(db)
process.exit(0)
