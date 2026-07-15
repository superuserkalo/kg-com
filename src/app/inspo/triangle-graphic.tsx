"use client"

export function TriangleGraphic() {
  return (
    <div className="relative">
      <svg width="200" height="173" viewBox="0 0 200 173" className="drop-shadow-sm">
        <defs>
          <linearGradient id="redToGreen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0000FF" />
            <stop offset="100%" stopColor="#00FF00" />
          </linearGradient>
          <linearGradient id="topGradient" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FF0000" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {/* Base triangle with blue to green gradient */}
        <polygon points="100,0 0,173 200,173" fill="url(#redToGreen)" />
        {/* Overlay for red vertex blend */}
        <polygon points="100,0 0,173 200,173" fill="url(#topGradient)" style={{ mixBlendMode: "screen" }} />
        {/* Additional layer for proper RGB interpolation effect */}
        <polygon points="100,0 0,173 100,173" fill="url(#leftGrad)" />
        <defs>
          <linearGradient id="leftGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF0000" stopOpacity="1" />
            <stop offset="50%" stopColor="#8000FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0000FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF0000" stopOpacity="1" />
            <stop offset="50%" stopColor="#FFFF00" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00FF00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon className="leading-7 tracking-normal mb-0" points="100,0 100,173 200,173" fill="url(#rightGrad)" />
      </svg>
      
    </div>
  )
}
