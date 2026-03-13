import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import siteContent from '../content/site.json'
import './globals.css'
import Cursor from '../components/Cursor'
import Nav from '../components/Nav'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['500', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400'],
})

export const metadata = {
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  icons: {
    icon: '/images/cj-sports-c-mark.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual';window.scrollTo(0,0);" }} />
        <Cursor />
        <Nav />
        <main id="main-content">
          {children}
        </main>
      </body>
    </html>
  )
}
