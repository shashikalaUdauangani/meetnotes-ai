// app/page.tsx
'use client' // මේක ඉහලට එකතු කරන්න!

import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">MeetNotes AI</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <SignedIn>
                <Link 
                  href="/dashboard" 
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Dashboard
                </Link>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
              
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Sign In
                  </button>
                </SignInButton>
              </SignedOut>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - SignedOut users වලට */}
      <SignedOut>
        <div className="relative isolate px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                AI-Powered Meeting Notes
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Upload meeting recordings. Get automatic transcriptions, 
                summaries, and action items. Save hours of manual note-taking.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <SignInButton mode="modal">
                  <button className="rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-blue-500">
                    Get Started Free
                  </button>
                </SignInButton>
                
                <a href="#" className="text-lg font-semibold leading-6 text-gray-900">
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </SignedOut>

      {/* SignedIn users වලට */}
      <SignedIn>
        <div className="relative isolate px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Welcome to MeetNotes AI
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Ready to upload your first meeting? Click the button below to get started.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  href="/dashboard"
                  className="rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-blue-500"
                >
                  Go to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SignedIn>

      {/* Features Section (සියල්ලන්ටම) */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">
              Everything you need
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How MeetNotes AI Works
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {/* Features එකතු කරන්න */}
              <div className="flex flex-col items-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                  <span className="text-2xl">🎤</span>
                </div>
                <dt className="text-lg font-semibold leading-7 text-gray-900">
                  1. Upload Recording
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Upload your meeting audio or video files
                </dd>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                  <span className="text-2xl">🤖</span>
                </div>
                <dt className="text-lg font-semibold leading-7 text-gray-900">
                  2. AI Processing
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  AI transcribes and analyzes your meeting
                </dd>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                  <span className="text-2xl">📝</span>
                </div>
                <dt className="text-lg font-semibold leading-7 text-gray-900">
                  3. Get Notes
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Receive summarized notes with action items
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}