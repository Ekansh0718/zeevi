import { useState } from 'react'
import { useSmoothScroll } from '@/lib/useSmoothScroll'
import type { FilterKey } from '@/lib/data'
import Navbar from '@/sections/Navbar'
import Hero from '@/sections/Hero'
import Stats from '@/sections/Stats'
import Categories from '@/sections/Categories'
import Courses from '@/sections/Courses'
import Why from '@/sections/Why'
import Faq from '@/sections/Faq'
import Reviews from '@/sections/Reviews'
import Cta from '@/sections/Cta'
import Footer from '@/sections/Footer'

export default function App() {
  useSmoothScroll()
  const [filter, setFilter] = useState<FilterKey>('all')
  return (
    <>
      <Navbar />
      <main>
        <Hero onFilter={setFilter} />
        <Stats />
        <Categories onFilter={setFilter} />
        <Courses filter={filter} onFilter={setFilter} />
        <Why />
        <Faq />
        <Reviews />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
