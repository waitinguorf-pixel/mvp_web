import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface Point {
  x: number
  y: number
  vx: number
  vy: number
  connections: Point[]
}

export function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const points = useRef<Point[]>([])
  const animationFrameId = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const updateSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    updateSize()
    window.addEventListener("resize", updateSize)

    // Initialize points
    const initPoints = () => {
      const numberOfPoints = Math.floor((canvas.width * canvas.height) / 25000)
      points.current = Array.from({ length: numberOfPoints }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        connections: [],
      }))
    }
    initPoints()

    // Animation function
    const animate = () => {
      ctx.fillStyle = "#030711"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update points
      points.current.forEach((point) => {
        point.x += point.vx
        point.y += point.vy

        // Bounce off edges
        if (point.x < 0 || point.x > canvas.width) point.vx *= -1
        if (point.y < 0 || point.y > canvas.height) point.vy *= -1

        // Draw point
        ctx.beginPath()
        ctx.arc(point.x, point.y, 1, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(148, 163, 184, 0.5)"
        ctx.fill()
      })

      // Find and draw connections
      points.current.forEach((point) => {
        point.connections = []
        points.current.forEach((otherPoint) => {
          if (point === otherPoint) return

          const distance = Math.hypot(point.x - otherPoint.x, point.y - otherPoint.y)
          if (distance < 150) {
            point.connections.push(otherPoint)
            ctx.beginPath()
            ctx.moveTo(point.x, point.y)
            ctx.lineTo(otherPoint.x, otherPoint.y)
            ctx.strokeStyle = `rgba(148, 163, 184, ${1 - distance / 150})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animationFrameId.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", updateSize)
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [])

  return (
    <motion.canvas
      ref={canvasRef}
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
}

