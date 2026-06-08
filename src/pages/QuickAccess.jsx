import React from 'react'
import { FaAnglesRight } from 'react-icons/fa6'
import { GiTrophyCup } from 'react-icons/gi'
import { LiaCertificateSolid } from 'react-icons/lia'
import { Link } from 'react-router-dom'

const QuickAccess = () => {
  return (
    <div className="w-full bg-zinc-950 flex items-center justify-center py-20 px-4 sm:px-8 md:px-16 my-15 md:my-30">
      <div className="w-full max-w-7xl grid md:grid-cols-2 grid-cols-1 gap-y-14 md:gap-y-20 md:gap-x-16">

        {/* ---------- FIRST CARD ---------- */}
        <div className="relative w-full flex flex-col sm:flex-row items-center justify-between border border-neutral-800 bg-neutral-900/40 rounded-3xl p-6 sm:p-8 md:p-10 overflow-hidden group hover:border-sky-700/40 hover:shadow-lg hover:shadow-sky-700/10 transition-all duration-500">
          {/* Text Section */}
          <div className="space-y-3 sm:space-y-4 z-20 text-center sm:text-left">
            <h6 className="text-sm sm:text-base font-normal text-neutral-300">
              Earn a Professional
            </h6>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-sky-600 uppercase tracking-wider">
              Certificate
            </h1>

            <Link
              to="/programs"
              className="block w-fit mx-auto sm:mx-0 mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-700 to-purple-700 text-sm sm:text-base font-semibold flex items-center justify-center sm:justify-start gap-x-2 group/link ease-in-out duration-300"
            >
              View Programs
              <FaAnglesRight
                className="pt-0.5 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-700 to-purple-700 group-hover/link:translate-x-1 ease-in-out duration-300"
                style={{ fill: 'url(#gradient)' }}
              />
              <svg width="0" height="0">
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#6366f1' }} />
                  <stop offset="50%" style={{ stopColor: '#0369a1' }} />
                  <stop offset="100%" style={{ stopColor: '#7e22ce' }} />
                </linearGradient>
              </svg>
            </Link>
          </div>

          {/* Icon Section */}
          <div className="relative mt-8 sm:mt-0">
            <LiaCertificateSolid className="text-amber-600 text-6xl sm:text-7xl md:text-[8rem]" />
          </div>
        </div>

        {/* ---------- SECOND CARD ---------- */}
        <div className="relative w-full flex flex-col sm:flex-row items-center justify-between border border-neutral-800 bg-neutral-900/40 rounded-3xl p-6 sm:p-8 md:p-10 overflow-hidden group hover:border-sky-700/40 hover:shadow-lg hover:shadow-sky-700/10 transition-all duration-500">
          {/* Text Section */}
          <div className="space-y-3 sm:space-y-4 z-20 text-center sm:text-left">
            <h6 className="text-sm sm:text-base font-normal text-neutral-300">
              Award Winning
            </h6>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-sky-600 uppercase tracking-wider">
              Courses
            </h1>

            <Link
              to="/programs"
              className="block w-fit mx-auto sm:mx-0 mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-700 to-purple-700 text-sm sm:text-base font-semibold flex items-center justify-center sm:justify-start gap-x-2 group/link ease-in-out duration-300"
            >
              Explore Programs
              <FaAnglesRight
                className="pt-0.5 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-700 to-purple-700 group-hover/link:translate-x-1 ease-in-out duration-300"
                style={{ fill: 'url(#gradient)' }}
              />
              <svg width="0" height="0">
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#6366f1' }} />
                  <stop offset="50%" style={{ stopColor: '#0369a1' }} />
                  <stop offset="100%" style={{ stopColor: '#7e22ce' }} />
                </linearGradient>
              </svg>
            </Link>
          </div>

          {/* Icon Section */}
          <div className="relative mt-8 sm:mt-0">
            <GiTrophyCup className="text-amber-600 text-6xl sm:text-7xl md:text-[8rem]" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuickAccess
