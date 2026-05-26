import './globals.css'

export const metadata = {
  title: 'Memoir — Wedding Photo Sharing',
  description: 'Give guests a QR code. They scan, they share. You keep every candid moment — forever — in one private, gorgeous album.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
