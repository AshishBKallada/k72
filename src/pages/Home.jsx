import React from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomText from '../components/home/HomeBottomText'

const Home = () => {
  return (
    <div>
      <div className='w-screen h-screen fixed bg-red-500 fixed'>
    <Video />
      </div>
      <div className='w-screen h-screen relative flex flex-col pt-3 overflow-hidden items-center justify-between'>
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home