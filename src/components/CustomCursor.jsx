import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [dot, setDot] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setIsDesktop(mq.matches)
    if (!mq.matches) return

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setTimeout(() => setDot({ x: e.clientX, y: e.clientY }), 80)
    }
    const handleEnter = () => setHovering(true)
    const handleLeave = () => setHovering(false)

    window.addEventListener('mousemove', handleMove)
    const interactables = document.querySelectorAll('a, button, [role="button"]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      window.removeEventListener('mousemove', handleMove)
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [])

  if (!isDesktop) return null

  return (
    <>
      {/* Dot follower */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        animate={{ x: dot.x - 4, y: dot.y - 4 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
        style={{ width: 8, height: 8, background: '#3b82f6' }}
      />
      {/* Ring follower */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full"
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          scale: hovering ? 1.6 : 1,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
        style={{
          width: 40,
          height: 40,
          border: '1.5px solid rgba(59,130,246,0.5)',
          mixBlendMode: 'difference',
        }}
      />
    </>
  )
}
