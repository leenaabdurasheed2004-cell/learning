import React from 'react'
import statsData from '../constants/statsData'
import StatsCard from '../components/stats/StatsCard'

const Stats = () => {
  return (
    <div className='w-full flex items-center justify-center bg-neutral-100
    py-12 md:px-16 sm:px-10 px-4'>
        <div className="w-full grid md:grid-cols-4 grid-cols2 md:gap-10 gap-5">
            {statsData.map((stats,index)=>(
                <StatsCard key={index}{...stats}/>
            ))}
        </div>
    </div>
  )
}

export default Stats