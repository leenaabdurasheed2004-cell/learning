import React, { useEffect } from 'react'
import Hero from './Hero'
import Stats from './Stats'
import Category from './Category'
import Program from './Programs'
import QuickAccess from './QuickAccess'
import Blog from './Blog'

const Home = () => {

  useEffect(()=>{window.scrollTo(0,0)
  },[])
  return (
    <div className='space-y-16 w-full min-h-screen flex flex-col pb-16'>
      {/* Hero section */}
      <Hero/>

      {/* Stats Section */}
      <Stats/>
      <div className='!-mt-16'>

        {/* Category Section */}
        <Category/>

        {/* program section */}
        <Program/>

        {/* Quick access section */}
        <QuickAccess/>

        {/* Blog section */}
        <Blog/>
      </div>
    </div>
  )
}

export default Home