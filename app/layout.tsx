import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Abril_Fatface, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import PageBackground from "@/components/page-background"
import SocialLinks from "@/components/social-links"
import "./globals.css"

const abrilFatface = Abril_Fatface({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Found in Frames",
    template: "%s | Found in Frames",
  },
  description: "Long-form film reviews and criticism from Found in Frames.",
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/reviews", label: "Reviews" },
  { href: "/content", label: "Content" },
  { href: "/festivals", label: "Festivals" },
  { href: "/about", label: "About" },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${abrilFatface.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <PageBackground />
        <header className="sticky top-0 z-50 isolate border-b border-ink/10 bg-paper shadow-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/found-in-frames-logo.png"
                alt="Found in Frames"
                width={44}
                height={44}
                unoptimized
                className="rounded-full"
              />
              <span className="font-display text-xl font-bold text-maroon md:text-2xl">Found in Frames</span>
            </Link>
            <nav className="flex items-center gap-4 md:gap-6">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} prefetch={item.href === "/reviews" ? false : undefined} className="text-sm font-semibold text-ink/75 transition hover:text-orange">
                  {item.label}
                </Link>
              ))}
              <SocialLinks />
            </nav>
          </div>
        </header>
        <div className="relative z-10">{children}</div>
        <footer className="relative z-10 border-t border-ink/10 bg-cream">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex items-center gap-3">
              <Image
                src="/found-in-frames-logo.png"
                alt="Found in Frames"
                width={36}
                height={36}
                unoptimized
                className="rounded-full"
              />
              <p className="text-sm text-ink/70">&copy; {new Date().getFullYear()} Found in Frames</p>
            </div>
            <SocialLinks />
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  )
}
