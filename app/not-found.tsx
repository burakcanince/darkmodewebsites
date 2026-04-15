"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-8xl md:text-9xl font-bold text-white mb-4">404</h1>
      <div className="w-32 h-1 bg-gradient-to-r from-red-400 via-blue-400 to-green-400 mx-auto"></div>

      <div className="max-w-2xl mx-auto my-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
          Return to the homepage to continue exploring dark mode websites.
        </p>
      </div>

       <Link
          href="/"
          className="px-6 py-3 bg-[#2a2a2a] rounded-full text-white hover:bg-[#3a3a3a] transition-all text-sm font-medium border border-gray-600"
        >
          Back to Home
        </Link>
    </div>
  )
}