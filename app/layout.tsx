import { Analytics } from '@vercel/analytics/next'
import { PwaRegister } from '@/components/pwa-register'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Raíz & Renacer — Alquimia de los sentidos',
  description: 'Una invitación a honrar lo vivido, liberar lo que pesa y volver a saborear la vida. 19 de diciembre de 2026 · Tepoztlán, Morelos.',
  openGraph: { title: 'Raíz & Renacer', description: 'Alquimia de los sentidos · 19 de diciembre de 2026', locale: 'es_MX', type: 'website' },
  generator: 'v0.app',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Raíz & Renacer',
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/raiz-renacer-icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/raiz-renacer-icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#100B09',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        <PwaRegister />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
