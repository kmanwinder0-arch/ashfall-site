import { useEffect, useState } from 'react'

export default function usePointerType() {
  const [isFine, setIsFine] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)')
    setIsFine(query.matches)
    const listener = (e) => setIsFine(e.matches)
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, [])

  return isFine
}
