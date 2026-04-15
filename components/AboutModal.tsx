"use client"

import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

interface AboutModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AboutModal({ isOpen, onClose } : AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl bg-zinc-900 rounded-2xl p-4 md:p-8 lg:p-12 shadow-2xl border border-zinc-800 my-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-800"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl md:text-3xl lg:text-4xl font-light text-white tracking-tigh mb-4 md:mb-8 mt-8 md:mt-0 w-[calc(100%-2rem)]">
              About Dark Mode Websites
            </h2>

            <div className="space-y-4 md:space-y-6 text-zinc-300 leading-relaxed">
              <p className="text-sm md:text-base">
                Welcome to the ultimate collection of <strong className="text-white">dark mode websites</strong> and <strong className="text-white">dark themed websites</strong> that represent the pinnacle of modern web design. Our carefully curated gallery showcases the <strong className="text-white">best dark mode websites</strong> from leading brands and innovative startups.
              </p>

              <p className="text-sm md:text-base">
                Our dark mode website gallery features diverse categories including SaaS platforms, creative portfolios, developer tools, and e-commerce sites. Whether you're seeking dark mode inspiration for your next project or studying the latest trends in dark UI design, you'll find the perfect examples here.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-white text-sm md:text-base mt-4">
              Created by
              <Link href="https://instagram.com/silentcoding" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Image src="/silentcoding.png" alt="Silent Coding Logo" width={32} height={32} className="rounded-full" />
                silentcoding
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}