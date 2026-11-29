import React from 'react'
import type {Metadata} from 'next'

export const metadata: Metadata = {
    title: "About | Fruit Shop",
    description:"ร้านขายผลไม้ออนไลน์ ช่ำๆเริ่ดๆปังๆ"
}

function AboutPage() {
  return (
    <main className="p-8">
        <h1 className="text-4xl font-italic">About Page</h1>
        <p className="mt-4">Welcome to About Page</p>
    </main>
  )
}

export default AboutPage