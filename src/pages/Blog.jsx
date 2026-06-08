import React from 'react'
import blogData from '../constants/blogData'
import BlogCard from '../components/BlogCard'
import { Link } from 'react-router-dom'
import { FaAnglesRight } from 'react-icons/fa6'

const Blog = () => {
  return (
    <div className='w-full md:px-16 sm:px-10 px-4 space-y-8 my-[4rem] md:my-[6rem]'>

      {/* Top Section */}
      <div className="w-full flex items-center justify-between">
        <h2 className="text-2xl font-bold text-neutral-800">
          Latest Blogs
        </h2>

        <Link
          to="/blogs"
          className="flex items-center gap-2 text-sm md:text-base font-semibold text-neutral-700 hover:text-sky-800 
          cursor-pointer ease-in-out duration-300"
        >
          View All <FaAnglesRight />
        </Link>
      </div>

      {/* Blog Cards */}
      <div className="w-full grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 md:gap-10">
        {blogData.map((Programs, index) => (
          <BlogCard key={index} {...Programs} />
        ))}
      </div>
    </div>
  )
}

export default Blog
