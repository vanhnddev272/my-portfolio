'use client'

export function ScrollMask() {
  return (
    <div 
      className="fixed top-0 left-0 right-0 h-64 z-40 pointer-events-none"
      style={{
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
        maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
        background: 'linear-gradient(to bottom, rgba(5,6,8,0.8) 0%, rgba(5,6,8,0) 100%)'
      }}
    />
  )
}
