"use client"

import { ExternalLink, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

interface ViewModalProps {
  isOpen: boolean
  onClose: () => void
  site: {
    name: string
    url: string
    image: string
  } | null
}

export default function ViewModal({ isOpen, onClose, site }: ViewModalProps) {
  if (!site) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-4xl bg-zinc-900 rounded-2xl p-6 shadow-2xl border border-zinc-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-white hover:text-white transition-colors rounded-lg hover:bg-zinc-800"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center">
              <div className="text-lg md:text-2xl font-bold text-white mb-4">{site.name}</div>
              <div className="w-full h-[250px] md:h-[500px] relative mb-4">
                <Image
                  src={site.image}
                  alt={site.name}
                  layout="fill"
                  className="rounded-lg"
                />
              </div>
              <Link href={site.url} target="_blank" className="font-medium inline-flex items-center justify-center px-4 py-2 bg-white text-black rounded-[4px]" rel="noopener noreferrer">
                  <ExternalLink size={16} />
                  <span className="text-sm md:text-md pl-2">View Website</span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}