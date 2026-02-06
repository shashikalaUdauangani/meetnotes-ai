// app/dashboard/page.tsx
'use client'

import { UserButton } from '@clerk/nextjs'
import { useState } from 'react'
import Link from 'next/link'

export default function DashboardPage() {
  const [isUploading, setIsUploading] = useState(false)
  
  // User details ගන්න නම් useUser() hook එක use කරන්න
  // const { user } = useUser()

  const handleUpload = async (file: File) => {
    setIsUploading(true)
    // TODO: Implement upload logic
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsUploading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Dashboard
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">
                Welcome! {/* {user?.firstName || 'User'}! */}
              </span>
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      {/* Rest of the dashboard code remains the same */}
      {/* ... */}
    </div>
  )
}