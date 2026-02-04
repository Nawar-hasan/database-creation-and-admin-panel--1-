'use client'

export function PlasmaBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950" />
      
      {/* Animated Plasma Blobs */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px] animate-blob" />
      <div className="absolute top-0 -right-1/4 w-1/2 h-1/2 bg-secondary/20 rounded-full blur-[120px] animate-blob animation-delay-2000" />
      <div className="absolute -bottom-1/4 left-1/3 w-1/2 h-1/2 bg-primary/15 rounded-full blur-[120px] animate-blob animation-delay-4000" />
      
      {/* Overlay Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  )
}
