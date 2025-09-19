import { SparklesPreview } from '@/components/aceternity/SparklesPreview'
import React from 'react'
import About from './about/page'
import Skills from '@/components/Skills'
import Work from '@/components/Work'
// import VideoSection1 from '@/components/Videos'
import { Blogs } from '@/components/Blog'
import ContactPage from './contact/page'
import VideoSection1 from '@/components/Videos'



const Home = () => {
  return (
    <div >
           <SparklesPreview/>
           <About/>
      <VideoSection1/>
           
           <Work/>
           <Skills/>
           <Blogs/>
           <ContactPage/>
   
    </div>
  )
}

export default Home