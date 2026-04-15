"use client"

import { useState } from "react"
import { ExternalLink, Eye } from "lucide-react"
import { motion } from "framer-motion"
import { Frame } from "../data/data"
import BookmarkButton from "./BookmarkButton"
import ViewModal from "./ViewModal"
import Image from "next/image"

interface ListViewProps {
  frames: Frame[]
  secondFrames: Frame[]
  thirdFrames: Frame[]
  fourthFrames: Frame[]
}

export default function ListView({ frames, secondFrames, thirdFrames, fourthFrames }: ListViewProps) {
  const allFrames = [...frames, ...secondFrames, ...thirdFrames, ...fourthFrames]
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSite, setSelectedSite] = useState<Frame | null>(null)

  const openModal = (site: Frame) => {
    setSelectedSite(site)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedSite(null)
  }

  return (
    <div className="w-full space-y-4 h-full">
      {allFrames.map((frame, index) => (
        <motion.div
          key={frame.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="group relative"
        >
          <div className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 border border-transparent hover:border-white/10">
            {frame.badge === "new" && (
              <div className="absolute -top-1 -right-3 text-[10px] p-1.5 rounded-[4px]" style={{ background: 'linear-gradient(135deg, #2563eb 0%, #5a58ee 50%, #7b76f5 100%)', color: '#ffff' }}>
                NEW
              </div>
            )}
            <div className="flex-shrink-0 w-16 h-16 bg-zinc-800 rounded-lg overflow-hidden">
              <Image
                src={frame.image}
                alt={frame.siteName}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-grow">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-medium text-sm">{frame.siteName}</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openModal(frame)}
                    className="p-2 rounded-full backdrop-blur-sm transition-all duration-200s bg-[#3d3d3d] text-white hover:scale-110"
                    style={{ transition: 'all 0.2s ease' }}
                  >
                    <Eye className="bg-[#3d3d3d] text-white group-hover:text-white transition-colors flex-shrink-0" size={16} />
                  </button>
                  <BookmarkButton frameId={frame.id} size={16} className="bg-[#3d3d3d]" />

                  <a
                    href={frame.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full backdrop-blur-sm transition-all duration-200s bg-[#3d3d3d] text-white hover:scale-110"
                    style={{ transition: 'all 0.2s ease' }}
                  >
                    <ExternalLink className="bg-[#3d3d3d] text-white group-hover:text-white transition-colors flex-shrink-0" size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      <ViewModal
        isOpen={isModalOpen}
        onClose={closeModal}
        site={selectedSite ? { name: selectedSite.siteName, url: selectedSite.link, image: selectedSite.image } : null}
      />
    </div>
  )
}