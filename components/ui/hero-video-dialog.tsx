"use client"

import { useState, useEffect } from "react"
import { Play, XIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

type AnimationStyle =
  | "from-bottom"
  | "from-center"
  | "from-top"
  | "from-left"
  | "from-right"
  | "fade"
  | "top-in-bottom-out"
  | "left-in-right-out"

interface HeroVideoProps {
  animationStyle?: AnimationStyle
  videoSrc: string
  thumbnailSrc: string
  thumbnailAlt?: string
  className?: string
}

function getYouTubeEmbedUrl(urlOrId: string): { embedUrl: string; videoId: string } {
  let videoId = "gfqPstRDjLo"
  if (!urlOrId) {
    return {
      embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0`,
      videoId,
    }
  }

  const trimmed = urlOrId.trim()
  if (trimmed.includes("youtu.be/")) {
    const after = trimmed.split("youtu.be/")[1]
    videoId = after?.split("?")[0]?.split("/")[0] || videoId
  } else if (trimmed.includes("watch?v=")) {
    try {
      const parsed = new URL(trimmed)
      videoId = parsed.searchParams.get("v") || videoId
    } catch {
      const match = trimmed.match(/[?&]v=([^&#]+)/)
      if (match) videoId = match[1]
    }
  } else if (trimmed.includes("embed/")) {
    const after = trimmed.split("embed/")[1]
    videoId = after?.split("?")[0]?.split("/")[0] || videoId
  } else if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    videoId = trimmed
  }

  return {
    embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0`,
    videoId,
  }
}

export function HeroVideoDialog({
  videoSrc,
  thumbnailSrc,
  thumbnailAlt = "Video thumbnail",
  className,
}: HeroVideoProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const { embedUrl, videoId } = getYouTubeEmbedUrl(videoSrc)

  useEffect(() => {
    if (!isVideoOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsVideoOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isVideoOpen])

  return (
    <div className={cn("relative w-full", className)}>
      <AnimatePresence mode="wait">
        {!isVideoOpen ? (
          <motion.div
            key="thumbnail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              aria-label="Play video"
              className="group relative cursor-pointer border-0 bg-transparent p-0 w-full block"
              onClick={() => setIsVideoOpen(true)}
            >
              <img
                src={thumbnailSrc}
                alt={thumbnailAlt}
                width={1920}
                height={1080}
                className="w-full rounded-md border shadow-lg transition-all duration-200 ease-out group-hover:brightness-[0.8]"
              />
              <div className="absolute inset-0 flex scale-[0.9] items-center justify-center rounded-2xl transition-all duration-200 ease-out group-hover:scale-100">
                <div className="bg-primary/10 flex size-28 items-center justify-center rounded-full backdrop-blur-md">
                  <div
                    className={`from-primary/30 to-primary relative flex size-20 scale-100 items-center justify-center rounded-full bg-linear-to-b shadow-md transition-all duration-200 ease-out group-hover:scale-[1.2]`}
                  >
                    <Play
                      className="size-8 scale-100 fill-white text-white transition-transform duration-200 ease-out group-hover:scale-105"
                      style={{
                        filter:
                          "drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))",
                      }}
                    />
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="video-player"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative aspect-video w-full overflow-hidden rounded-md border shadow-lg bg-black"
          >
            {/* Close / Back Button */}
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-black/75 hover:bg-black px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md border border-white/20 transition-all shadow-md cursor-pointer hover:scale-105"
            >
              <XIcon className="size-3.5" />
              <span>Close</span>
            </button>

            {/* Embedded YouTube Iframe */}
            <iframe
              src={embedUrl}
              title={thumbnailAlt || "YouTube Video Player"}
              className="size-full border-0 rounded-md"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />

            {/* Fallback Option */}
            <div className="absolute bottom-2 right-3 z-10 pointer-events-auto">
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-white/50 hover:text-white underline transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Watch on YouTube
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
