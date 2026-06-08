import React from 'react'
import testimonials from '../constants/testimonialData'
import { DiVim } from 'react-icons/di'
import ReviewCard from './ReviewCard'

const Reviews = () => {
  return (
    <div className='w-full space-y-6'>
        <div className="w-full flex items-center justify-between gap-4 py-4 border-b border-neutral-300 md:flex-nowrap flex-wrap">
            <h1 className="text-xl font-semibold text-neutral-800">
                Want to share your experience with us?
            </h1>
            <button className="border border-neutral-800 text-neutral-800 font-semibold py-3 px-8 rounded-full hover:bg-neutral-800 hover:text-white transition duration-300">
             Sign in to share
            </button>


        </div>
        <div className="space-y-1.5">
            <h3 className="text-xl font-semibold text-neutral-700">
                What our students say
            </h3>
            <p className="text-base text-neutral-600 font-normal">
                Here are some reviews from our students
            </p>
        </div>
        <div className="columns-1 sm:columns-2 lg-columns-3 gap-4 space-y-4">
            {testimonials.map((review,index)=>(
                <div key={index} className='break-inside-avoid w-full'>
                    <ReviewCard testimonial={review}/>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Reviews