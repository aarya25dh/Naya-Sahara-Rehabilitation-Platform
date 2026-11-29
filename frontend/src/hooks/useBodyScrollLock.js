import { useEffect } from 'react'

let activeLocks = 0
let savedScrollY = 0

export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined

    if (activeLocks === 0) {
      savedScrollY = window.scrollY
      document.body.style.top = `-${savedScrollY}px`
      document.body.classList.add('body-scroll-locked')
    }

    activeLocks += 1

    return () => {
      activeLocks -= 1
      if (activeLocks === 0) {
        document.body.classList.remove('body-scroll-locked')
        document.body.style.top = ''
        window.scrollTo(0, savedScrollY)
      }
    }
  }, [locked])
}
