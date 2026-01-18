import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'УДОМА — Сеть продуктовых магазинов у дома',
  description: 'Свежие продукты, выгодные цены, круглосуточная работа. Найдите ближайший магазин УДОМА.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="antialiased m-0 p-0">
        <Header />
        <main id="app-main" className="m-0 p-0">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
