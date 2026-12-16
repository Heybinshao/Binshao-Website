"use client"

import { useEffect, useRef, useState } from "react"

/**
 * 树叶投影效果 — 仅当 html 有 .sunny 类时激活
 * 兼容 Safari / iOS 低电量 / 微信内置浏览器自动播放限制：
 * 1) 使用 poster 首帧静图兜底，加载前或禁自动播放时也有光影
 * 2) 监听 canplay + 首次用户交互自动补触发 play()
 */
export function LeavesOverlay() {
  const [active, setActive] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const html = document.documentElement

    const check = () => {
      setActive(html.classList.contains("sunny"))
    }

    check()

    const observer = new MutationObserver(check)
    observer.observe(html, { attributes: true, attributeFilter: ["class"] })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Explicitly enforce muted on DOM element for Safari/iOS autoplay policy
    video.defaultMuted = true
    video.muted = true

    if (!active) {
      video.pause()
      return
    }

    let cleanedUp = false

    const removeInteractionListeners = () => {
      window.removeEventListener("pointerdown", tryPlay)
      window.removeEventListener("touchstart", tryPlay)
      window.removeEventListener("keydown", tryPlay)
    }

    const tryPlay = () => {
      if (cleanedUp) return
      const promise = video.play()
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => {
            removeInteractionListeners()
          })
          .catch(() => {
            // Autoplay blocked (e.g., iOS Low Power Mode / WeChat): wait for first user gesture
            window.addEventListener("pointerdown", tryPlay, { passive: true })
            window.addEventListener("touchstart", tryPlay, { passive: true })
            window.addEventListener("keydown", tryPlay, { passive: true })
          })
      }
    }

    const onCanPlay = () => {
      if (video.paused) tryPlay()
    }

    video.addEventListener("canplay", onCanPlay)
    if (video.readyState === 0) {
      video.load()
    }
    tryPlay()

    return () => {
      cleanedUp = true
      video.removeEventListener("canplay", onCanPlay)
      removeInteractionListeners()
    }
  }, [active])

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[999] h-lvh opacity-0 transition-opacity duration-700 data-[active=true]:opacity-100"
      data-active={active}
      style={{ mixBlendMode: "multiply" }}
    >
      <video
        ref={videoRef}
        src="/leaves.mp4"
        poster="/leaves-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        className="pointer-events-none h-full w-full object-cover select-none"
        style={{ WebkitUserSelect: "none", userSelect: "none" }}
      />
    </div>
  )
}
