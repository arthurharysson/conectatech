import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'ConectaTech — Capacitação em Hardware',
  description:
    'Plataforma educativa de capacitação em hardware e componentes de computadores. Aprenda informática do zero com módulos interativos e conquiste seu certificado.',
  keywords: ['hardware', 'computadores', 'informática', 'curso online', 'capacitação', 'tecnologia'],
  authors: [{ name: 'Arthur Harysson Matos Silva' }],
  creator: 'ConectaTech — UNINTER 2026',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-slate-950 antialiased">{children}</body>
    </html>
  )
}
