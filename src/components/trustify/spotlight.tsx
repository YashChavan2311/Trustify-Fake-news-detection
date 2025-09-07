"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function Spotlight() {
  const { theme } = useTheme()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isMounted, setIsMounted] = useState(false);


  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  if (!isMounted || theme !== "dark") {
    return null
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-all duration-300"
      style={{
        background: `radial-gradient(600px at ${position.x}px ${position.y}px, rgba(45, 27, 99, 0.15), transparent 80%)`,
      }}
    />
  )
}
