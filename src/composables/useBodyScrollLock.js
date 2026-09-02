import { onUnmounted, watch } from 'vue'

const LOCK_CLASS = 'nav-menu-open'
let lockCount = 0
let scrollPosition = 0

function lockScroll() {
  if (lockCount === 0) {
    scrollPosition = window.scrollY
    document.documentElement.classList.add(LOCK_CLASS)
    document.body.classList.add(LOCK_CLASS)
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollPosition}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'
  }

  lockCount += 1
}

function unlockScroll() {
  if (lockCount === 0) {
    return
  }

  lockCount -= 1

  if (lockCount > 0) {
    return
  }

  document.documentElement.classList.remove(LOCK_CLASS)
  document.body.classList.remove(LOCK_CLASS)
  document.body.style.position = ''
  document.body.style.top = ''
  document.body.style.left = ''
  document.body.style.right = ''
  document.body.style.width = ''
  window.scrollTo(0, scrollPosition)
}

export function useBodyScrollLock(isOpen) {
  watch(
    isOpen,
    (open) => {
      if (open) {
        lockScroll()
      } else {
        unlockScroll()
      }
    },
    { immediate: true },
  )

  onUnmounted(() => {
    if (isOpen.value) {
      unlockScroll()
    }
  })
}
