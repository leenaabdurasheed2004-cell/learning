import React from 'react'

const Overview = () => {
  return (
    <div className='space-y-1.5'>
        <h1 className="text-xl font-semibold text-neutral-700">
            About the Course
        </h1>
        <p className='text-sm font-normal text-neutral'>
            This comprehensive web development bootcamp takes you from absolute beginer to professional developer.
             you will learn all the tools and technologies you need to built full-stack web applications. 

        </p>
                                <div className='space-y-1.5'>
                                    <h3 className="text-xl text-neutral-700 font-semibold">
                                        What you'll learn
                                    </h3>
                                    <ul className="list-disc list-inside px-2">
                                        <li className="text-neutral-600 text-base font-normal">
                                            Understand the fundamental of the development.
                                        </li>
                                        <li className="text-neutral-600 text-base font-normal">
                                           Core concepts of html,css and javascript.
                                        </li>
                                        <li className="text-neutral-600 text-base font-normal">
                                           Built responsive and user-friendly interfaces,more...
                                        </li>
                                        <li className="text-neutral-600 text-base font-normal">
                                            Learn to build full-stack web applications using html,css and javascript.
                                        </li>
                                       
                                    </ul>
                                </div>

    </div>
  )
}

export default Overview