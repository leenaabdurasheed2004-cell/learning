import React from 'react'
import PageBanner from '../components/PageBanner'
// import VideoPlayer from '../components/VideoPlayer'
import Description from './Description'
import { FaCheck, FaPlay } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Quiz from './Quiz'

const Enroll = () => {
  return (
                <div className='w-full min-h-screen flex-col space-y-16 pb-16'>
            {/* Page Top banner section */}
            <PageBanner pageTitle={"Enroll Programs "} />

            {/* program contents */}
            <div className="w-full space-y-16 md:px-16 sm:px-10 px-4">
                <div className="w-full grid md:grid-cols-5 grid-cols-1 md:gap-12 gap-10 grid-row-dense items-start">
                    {/* video and Description */}
                    <div className="w-full md:col-span-3 col-span-5 space-y-12">
                        {/* video player */}
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/F4zr1aMevB4?si=KmhYr9skuYofAmzX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>                        {/* description */}
                        <Description/>
                    </div>
                    {/* Course progress and quiz section */}
                    <div className="w-full md:col-span-2 col-span-5 space-y-8 sticky top-28">
                        <div className="w-full border border border-neutral-300 md:p-6 p-3 rounded-xl space-y-8">
                            {/* title */}
                            <div className="space-y-2">
                                <h5 className="text-base text-neutral-600 font-medium">
                                    Your course progress
                                </h5>
                                <div className="w-full bg-indigo-500/5 border-indigo-200 rounded-xl p-4 space-y-2">
                                <div className="w-full flex items-center justify-between">
                                    <p className="text-sm text-neutral-600 font-medium">
                                        25%
                                    </p>
                                    <p className="text-sm text-neutral-600 font-medium">
                                        4 <span className='text-neutral-400'>
                                            /20 lessons
                                        </span>
                                    </p>
                                </div>
                                <div className="relative h-2 5 bg-neutral-300 w-full mb-2 cursor-pointer rounded-full">
                                    <div className="absolute h-full bg-indigo-500 w-[25%] rounded-full"></div>
                                </div>
                                </div>
                            </div>
                            {/* video */}
                             <div className="space-y-2">
                                <h5 className="text-base text-neutral-600 font-medium">
                                    Video Course Title
                                </h5>
                                <div className="w-full space-y-1">
                                    <Link to='/' className='w-full flex items-center gap-3 bg-indigo-100/20 hover:bg-indigo-500/10 
                                    p-3 rounded-lg ease-in-out duration-300'>
                                        <div className="flex items-center gap-x-2">
                                            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-indigo-500/5 border border-indigo-200">
                                            <FaCheck size={16} className='text-indigo-500'/>
                                            </div>
                                            <h1 className="text-base text-neutral-800 font-semibold flex-1">
                                                Introduction to course
                                            </h1>
                                        </div>
                                    </Link>
                                    <Link to='/' className='w-full flex items-center justify-between gap-3 bg-transparent hover:bg-indigo-500/10 
                                    p-3 rounded-lg ease-in-out duration-300'>
                                        <div className="flex items-center gap-x-2">
                                            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-indigo-500/5 border border-indigo-200">
                                            <FaPlay size={16} className='text-indigo-500'/>
                                            </div>
                                            <h1 className="text-base text-neutral-800 font-semibold flex-1">
                                                Basic of funtamental Course
                                            </h1>
                                        </div>
                                    </Link>

                                </div>
                             </div>
                           
                        </div>
                        {/* Quiz */}
                        <Quiz/>
                    </div>

                </div>
            </div>
    </div>
  )
}

export default Enroll