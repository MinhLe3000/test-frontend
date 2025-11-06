import './globals.css'

export const metadata = {
  title: 'Next.js + Flask App',
  description: 'Ứng dụng đơn giản với Next.js và Flask',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}
