import React from 'react'
import './styles.css'

export const metadata = {
  title: 'Vvspl tech admin panel',
  description: 'To update blogs, gallery and FAQs of the vvsppl website',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
