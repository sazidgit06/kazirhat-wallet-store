import React from 'react'
import img from '../../assets/banner.webp'

export default function Header() {
  return (
     <div className="relative w-full overflow-hidden">
  <img
    src={img}
    alt="Banner"
    className="w-full h-[850px] object-cover"
  />

  <svg
    viewBox="0 0 1440 120"
    className="absolute bottom-0 left-0 w-full"
    preserveAspectRatio="none"
  >
    <path
      d="
        M0,70
        C120,40 240,100 360,70
        C480,40 600,100 720,70
        C840,40 960,100 1080,70
        C1200,40 1320,100 1440,70
        L1440,120
        L0,120
        Z
      "
      fill="#fdf8f3"
    />
  </svg>
</div>

  )
}
