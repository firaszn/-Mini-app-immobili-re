// Simple ripple effect: when an element with class `ripple` receives pointerdown,
// we create a span, position it at the pointer location and animate it.
function createRipple(event: PointerEvent) {
  const target = event.target as HTMLElement | null
  if (!target) return
  // find the closest element that has the `ripple` class
  const el = target.closest('.ripple') as HTMLElement | null
  if (!el) return

  const rect = el.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height) * 0.6
  const x = event.clientX - rect.left - size / 2
  const y = event.clientY - rect.top - size / 2

  const span = document.createElement('span')
  span.className = 'ripple-effect ripple-animate'
  span.style.width = `${size}px`
  span.style.height = `${size}px`
  span.style.left = `${x}px`
  span.style.top = `${y}px`
  el.appendChild(span)

  // remove after animation completes
  span.addEventListener('animationend', () => {
    span.remove()
  }, { once: true })
}

// Attach global listener on module import
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.addEventListener('pointerdown', createRipple as EventListener)
}

export {}
