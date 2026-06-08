import React, { useState } from 'react'
import PageBanner from '../components/PageBanner'
import programsData from '../constants/programsData'
import ProgramCard from '../components/ProgramCard'

const ProgramPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Filter logic
  const filteredPrograms = programsData.filter(program => {
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className='w-full min-h-screen flex-col space-y-16 pb-16'>
      {/* Page Top banner section */}
      <PageBanner pageTitle={"ProgramPage"} />

      {/* Programs contents */}
      <div className="space-y-8 w-full md:px-16 sm:px-10 px-4">
        {/* Search and Filter */}
        <div className="w-full flex items-center gap-6">
          <input
            type="text"
            placeholder='Search programs...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm w-full rounded-lg px-3 h-12 bg-transparent focus:bg-sky-500/5 border border-neutral-300 focus:border-sky-500 outline-none ease-in-out duration-300"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="max-w-sm w-fit rounded-lg px-3 h-12 bg-transparent focus:bg-sky-500/5 border border-neutral-300 focus:border-sky-500 outline-none ease-in-out duration-300"
          >
            <option value="all">All Categories</option>
            <option value="Web">Web Development</option>
            <option value="Data">Data Science</option>
            <option value="Mobile">Mobile Development</option>
            <option value="Design">Design</option>
          </select>
        </div>

        {/* Program Cards */}
        {filteredPrograms.length === 0 ? (
          <p className="text-center text-neutral-500">No programs found for this category.</p>
        ) : (
          <div className="w-full grid md:grid-cols-3 grid-cols-1 md:gap-x-10 md:gap-y-10 gap-y-6">
            {filteredPrograms.map((program, index) => (
              <ProgramCard key={index} {...program} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProgramPage