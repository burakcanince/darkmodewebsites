"use client"

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { Frame } from '../data/data'

type BookmarksContextType = {
  bookmarks: number[]
  toggleBookmark: (frameId: number) => void
  isBookmarked: (frameId: number) => boolean
  getBookmarkedFrames: (allFrames: Frame[]) => Frame[]
  clearAllBookmarks: () => void
  isInitialized: boolean
}

const BookmarksContext = createContext<BookmarksContextType | undefined>(undefined)

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<number[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkmodewebsites-bookmarks')
      if (saved) {
        try {
          setBookmarks(JSON.parse(saved))
        } catch (error) {
          console.error('Error loading bookmarks:', error)
          setBookmarks([])
        }
      }
      setIsInitialized(true)
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined' && isInitialized) {
      localStorage.setItem('darkmodewebsites-bookmarks', JSON.stringify(bookmarks))
    }
  }, [bookmarks, isInitialized])

  const toggleBookmark = (frameId: number) => {
    setBookmarks(prev => {
      if (prev.includes(frameId)) {
        return prev.filter(id => id !== frameId)
      } else {
        return [...prev, frameId]
      }
    })
  }

  const isBookmarked = (frameId: number) => {
    return bookmarks.includes(frameId)
  }

  const getBookmarkedFrames = (allFrames: Frame[]) => {
    return allFrames.filter(frame => bookmarks.includes(frame.id))
  }

  const clearAllBookmarks = () => {
    setBookmarks([])
  }

  const value = {
    bookmarks,
    toggleBookmark,
    isBookmarked,
    getBookmarkedFrames,
    clearAllBookmarks,
    isInitialized
  }

  return (
    <BookmarksContext.Provider value={value}>
      {children}
    </BookmarksContext.Provider>
  )
}

export function useBookmarks() {
  const context = useContext(BookmarksContext)
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarksProvider')
  }
  return context
}
