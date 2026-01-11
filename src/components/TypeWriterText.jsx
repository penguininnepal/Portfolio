import { motion } from "framer-motion"
import { useEffect, useState, useMemo } from "react"

export default function Hero() {
  const texts = useMemo(
    () => ["Frontend Developer", "Graphic Designer", "IT Student"],
    []
  )

  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[index]
    let timeout

    if (!deleting && subIndex < current.length) {
      timeout = setTimeout(() => setSubIndex(subIndex + 1), 80)
    } else if (deleting && subIndex > 0) {
      timeout = setTimeout(() => setSubIndex(subIndex - 1), 40)
    } else if (!deleting && subIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1200)
    } else if (deleting && subIndex === 0) {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % texts.length)
    }

    return () => clearTimeout(timeout)
  }, [subIndex, deleting, index, texts])

  return (
    <div className="text-3xl font-monoton-regular">
      <motion.h1
        key={texts[index]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {texts[index].substring(0, subIndex)}
        <span className="ml-1 w-px h-[1em] bg-current animate-pulse" />
      </motion.h1>
    </div>
  )
}