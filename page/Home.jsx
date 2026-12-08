import Banner from '@/layouts/Banner'
import Service from '@/layouts/Service'
import About from '@/layouts/About'
import RecentProjects from '@/layouts/RecentProjects'
import WorkExample from '@/layouts/WorkExample'
import Testimonials from '@/layouts/Testimonials'
import Contact from '@/layouts/Contact'
import Blog from '@/layouts/Blog'
import React from 'react'

const Home = () => {
  return (
    <main id="home">
      <Banner />
      <Service />
      <About />
      <RecentProjects />
      <WorkExample />
      <Testimonials />
      <Contact />
      <Blog />
    </main>
  )
}

export default Home